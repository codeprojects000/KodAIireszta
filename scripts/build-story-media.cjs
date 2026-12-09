'use strict';
const cinema=require('./build-story-cinema.cjs');module.exports=cinema;if(require.main===module)console.log(cinema.run(require('node:path').resolve(__dirname,'..')).join('\n'));
