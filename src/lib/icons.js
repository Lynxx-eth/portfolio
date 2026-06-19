/**
 * Central icon registry.
 *
 * Components reference icons by *string name* (from data/content.js), but we
 * must NOT do `import * as Icons from 'lucide-react'` — that pulls the entire
 * icon set into the bundle and kills tree-shaking. Instead we import only the
 * icons we actually use and look them up through this map.
 */
import {
  Github,
  Linkedin,
  Twitter,
  Mail,
  Link,
  Layout,
  Server,
  Boxes,
  Database,
  Cloud,
  Code2,
  Globe,
  FileCode2,
  Link2,
  Sparkles,
} from 'lucide-react'

export const iconMap = {
  // Socials
  Github,
  Linkedin,
  Twitter,
  Mail,
  Link,
  // Skill categories
  Layout,
  Server,
  Boxes,
  Database,
  Cloud,
  Code2,
  // Services
  Globe,
  FileCode2,
  Link2,
  Sparkles,
}

/** Resolve an icon by name, falling back to a sensible default. */
export function getIcon(name, fallback = Link) {
  return iconMap[name] ?? fallback
}
