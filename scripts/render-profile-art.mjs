import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { avatarProposalNames, projectModuleNames, renderAvatarProposal, renderFooter, renderProjectModule } from '../src/renderers/profile-art.mjs';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const modules = resolve(root, 'assets/projects/modules');
const avatars = resolve(root, 'preview/avatar-proposals');
const brand = resolve(root, 'assets/brand');
await mkdir(modules, { recursive: true });
await mkdir(avatars, { recursive: true });
await mkdir(brand, { recursive: true });
for (const name of projectModuleNames) for (const theme of ['dark', 'light']) {
  await writeFile(resolve(modules, `${name}.${theme}.svg`), renderProjectModule(name, theme), 'utf8');
}
for (const name of avatarProposalNames) {
  await writeFile(resolve(avatars, `${name}.svg`), renderAvatarProposal(name), 'utf8');
}
for (const theme of ['dark', 'light']) await writeFile(resolve(brand, `viruna-footer.${theme}.svg`), renderFooter(theme), 'utf8');
console.log(`Rendered ${projectModuleNames.length * 2} theme-aware concept modules, two footers and ${avatarProposalNames.length} local avatar proposals.`);
