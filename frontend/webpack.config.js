const path = require("path");
const webpack = require('webpack');

module.exports = {
    // webpack-cli sets WEBPACK_SERVE when running the dev server
    mode: process.env.WEBPACK_SERVE ? "development" : "production",
    entry: "./src/index.tsx",
    module: {
        rules: [
            {
                test: /\.(ts|tsx|jsx)$/,
                use: {
                    loader: "babel-loader",
                    options: {
                        presets: [
                            '@babel/preset-env',
                            '@babel/preset-typescript',
                            '@babel/react'
                        ],
                        plugins: [
                            '@babel/plugin-proposal-class-properties'
                        ]
                    }
                },
                exclude: /node_modules/
            },
            {
                test: /\.css$/,
                use: ["style-loader", "css-loader"]
            },
            {
                test: /\.(png|jpe?g|gif|svg|woff|woff2|ttf|eot|ico)$/,
                type: "asset/resource",
                generator: {
                    filename: "assets/[name].[hash][ext]"
                }
            }
        ]
    },
    resolve: {
        extensions: [".tsx", ".ts", ".js", ".jsx", ".css"]
    },
    output: {
        path: path.resolve(__dirname, "dist"),
        filename: "bundle.js"
    },
    plugins: [
        new webpack.DefinePlugin({
            'process.env.REACT_APP_API_ENDPOINT': JSON.stringify(process.env.REACT_APP_API_ENDPOINT)
        }),
    ],
    devServer: {
        static: {
            directory: path.join(__dirname, "dist")
        },
        compress: true,
        open: true,
        port: 9000
    }
};
