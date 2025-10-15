const path = require('path');

module.exports = {
  entry: './react-src/index.js',
  output: {
    path: path.resolve(__dirname, 'js/dist'),
    filename: 'react-app.bundle.js',
  },
  module: {
    rules: [
      {
        test: /\.js$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: ['@babel/preset-react'],
          },
        },
      },
    ],
  },
  mode: 'development',
};