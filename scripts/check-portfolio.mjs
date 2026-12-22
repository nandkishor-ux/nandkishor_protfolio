import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
const projects = JSON.parse(readFileSync('public/data/projects.json','utf8'));
const skills = JSON.parse(readFileSync('public/data/skills.json','utf8'));
assert.equal(new Set(projects.map(p => p.id)).size, projects.length);
assert.equal(projects[0].id, 'neuroroute');
for (const project of projects) {
  for (const key of ['title','summary','detail','repo']) assert.ok(project[key], key);
  assert.ok(project.tags.length && project.metrics.length);
  assert.equal(new URL(project.links.github).hostname,'github.com');
  if (project.links.demo) assert.equal(new URL(project.links.demo).protocol,'https:');
  for (const image of project.images || []) assert.ok(existsSync('public' + image), image);
}
assert.ok(Object.keys(skills).length >= 4);
for (const path of ['index.html','data/projects.json','data/skills.json','robots.txt','sitemap.xml','favicon.svg','images/profile.jpg','resume/Nand_Kishor_Kumar_Resume.pdf']) assert.ok(existsSync('dist/' + path), path);
const home = readFileSync('dist/index.html','utf8');
assert.ok(home.includes('Applied AI'));
assert.ok(home.includes('rel="canonical"'));
console.log('Portfolio content and production assets validated.');
