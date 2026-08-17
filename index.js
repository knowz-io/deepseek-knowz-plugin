import { readdir, readFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

export const name = 'dsh-knowz'
export const inject = ['skills']

const here = dirname(fileURLToPath(import.meta.url))

function warn(ctx, message) {
  if (typeof ctx?.logger?.warn === 'function') ctx.logger.warn(message)
  else console.warn(message)
}

function parseFrontmatterString(block, key) {
  const match = block.match(new RegExp('^' + key + ':\\s*(.*)$', 'm'))
  if (!match) return undefined
  let value = match[1].trim()
  if (
    (value.startsWith('"') && value.endsWith('"')) ||
    (value.startsWith("'") && value.endsWith("'"))
  ) {
    value = value.slice(1, -1)
  }
  return value
}

function parseSkillMarkdown(raw, label) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/)
  if (!match) throw new Error(label + ': missing YAML frontmatter')
  const name = parseFrontmatterString(match[1], 'name')
  const description = parseFrontmatterString(match[1], 'description')
  if (!name || !description) {
    throw new Error(label + ': frontmatter requires name and description')
  }
  return { name, description, content: match[2] }
}

async function loadBundledSkills(ctx) {
  const candidates = [
    join(here, 'skills'),
    join(here, '../../../../skills/knowz'),
  ]
  let skillsRoot
  let entries
  let lastErr
  for (const dir of candidates) {
    try {
      entries = await readdir(dir, { withFileTypes: true })
      skillsRoot = dir
      break
    } catch (err) {
      lastErr = err
    }
  }
  if (!skillsRoot) {
    warn(ctx, '[dsh-knowz] could not read skills directory: ' + lastErr.message)
    return []
  }

  const skills = []
  for (const entry of entries) {
    if (!entry.isDirectory()) continue
    const skillDir = join(skillsRoot, entry.name)
    const skillFile = join(skillDir, 'SKILL.md')
    let raw
    try {
      raw = await readFile(skillFile, 'utf8')
    } catch {
      continue
    }
    try {
      skills.push({ ...parseSkillMarkdown(raw, entry.name), skillDir })
    } catch (err) {
      warn(ctx, '[dsh-knowz] skipped ' + entry.name + ': ' + err.message)
    }
  }
  return skills
}

export async function apply(ctx) {
  if (!ctx?.skills || typeof ctx.skills.register !== 'function') {
    warn(ctx, '[dsh-knowz] ctx.skills is missing; bundled skills not registered')
    return
  }

  const skills = await loadBundledSkills(ctx)
  for (const skill of skills) {
    ctx.skills.register({
      name: skill.name,
      description: skill.description,
      content: skill.content,
      source: 'bundled',
      resourceBase: { kind: 'directory', path: skill.skillDir },
    })
  }
}
