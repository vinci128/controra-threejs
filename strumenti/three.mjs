// Rigenera vendor/three.min.js: Three.js in un solo file classico, cosi' index.html si apre anche con un doppio clic
import {build} from 'esbuild';
import {copyFileSync,readFileSync} from 'node:fs';
const v=JSON.parse(readFileSync('node_modules/three/package.json')).version;
await build({stdin:{contents:`import * as T from 'three';globalThis.THREE={...T};`,resolveDir:'.'},bundle:true,minify:true,format:'iife',target:'es2022',legalComments:'none',banner:{js:`/* Three.js ${v} - MIT - https://threejs.org - vedi three.LICENSE */`},outfile:'vendor/three.min.js'});
copyFileSync('node_modules/three/LICENSE','vendor/three.LICENSE');
