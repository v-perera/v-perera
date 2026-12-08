import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { avatarProposalNames, capabilityIconNames, projectModuleNames, renderAvatarProposal, renderCapabilityIcon, renderFooter, renderProjectModule } from '../src/renderers/profile-art.mjs';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const modules = resolve(root, 'assets/projects/modules');
const avatars = resolve(root, 'preview/avatar-proposals');
const brand = resolve(root, 'assets/brand');
const icons = resolve(root, 'assets/icons');
await mkdir(modules, { recursive: true });
await mkdir(avatars, { recursive: true });
await mkdir(brand, { recursive: true });
await mkdir(icons, { recursive: true });
for (const name of projectModuleNames) for (const theme of ['dark', 'light']) {
  await writeFile(resolve(modules, `${name}.${theme}.svg`), renderProjectModule(name, theme), 'utf8');
}
for (const name of capabilityIconNames) for (const theme of ['dark', 'light']) {
  await writeFile(resolve(icons, `${name}.${theme}.svg`), renderCapabilityIcon(name, theme), 'utf8');
}
for (const name of avatarProposalNames) {
  await writeFile(resolve(avatars, `${name}.svg`), renderAvatarProposal(name), 'utf8');
}
for (const theme of ['dark', 'light']) await writeFile(resolve(brand, `viruna-footer.${theme}.svg`), renderFooter(theme), 'utf8');
console.log(`Rendered ${projectModuleNames.length * 2} theme-aware concept modules, ${capabilityIconNames.length * 2} capability illustrations, two footers and ${avatarProposalNames.length} local avatar proposals.`);
