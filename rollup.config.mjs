import rolster from '@rolster/rollup';

export default rolster({
  requiredEsm: true,
  entryFiles: ['index'],
  packages: [
    'lottie-web',
    'lottie-web/build/player/lottie_light',
    'react',
    'react/jsx-runtime',
    'react-dom'
  ]
}).map((config) => ({
  ...config,
  output: config.output.map((output) => ({ ...output, exports: 'named' }))
}));
