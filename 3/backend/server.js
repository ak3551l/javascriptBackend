import express from "express";

const app = express();


app.get('/', (req, res) => {
    res.send('Server is ready');
});

// during deployment, it's compulsory to use port from process.env
const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log(`Server at https://localhost:${port}`);
}
);  