const HtmlWebpackPlugin = require("html-webpack-plugin");
const ModuleFederationPlugin = require("webpack/lib/container/ModuleFederationPlugin");

module.exports = {
    mode: process.env.NODE_ENV || "development",
    entry: "./src/index.tsx", // Standalone ishga tushirish uchun entry point
    output: {
        publicPath: "auto", // Production uchun
    },
    devServer: {
        port: 3001, // React MF uchun alohida port
        historyApiFallback: true,
    },
    module: {
        rules: [{
                test: /\.tsx?$/,
                loader: "babel-loader",
                exclude: /node_modules/,
                options: {
                    presets: ["@babel/preset-react", "@babel/preset-typescript"],
                },
            },
            {
                test: /\.css$/,
                use: ["style-loader", "css-loader"],
            },
        ],
    },
    resolve: {
        extensions: [".tsx", ".ts", ".jsx", ".js"],
    },
    plugins: [
        // Module Federation Plugin - bu mikrofrontend o'z modullarini "expose" qiladi
        new ModuleFederationPlugin({
            name: "reactMF", // Bu mikrofrontend nomi (container da ishlatiladi)
            filename: "remoteEntry.js", // Bu fayl container tomonidan yuklanadi
            exposes: {
                // Bu yerda qaysi komponentlarni expose qilishni belgilaymiz
                "./ReactApp": "./src/App.tsx", // "./ReactApp" - container da import qilinadigan nom
            },
            shared: {
                // Shared dependencies - React container bilan bir xil versiyada bo'lishi kerak
                react: {
                    singleton: true,
                    requiredVersion: "^18.2.0",
                    eager: true, // React har doim kerak
                },
                "react-dom": {
                    singleton: true,
                    requiredVersion: "^18.2.0",
                    eager: true, // React DOM ham har doim kerak
                },
            },
        }),
        new HtmlWebpackPlugin({
            template: "./public/index.html",
        }),
    ],
};