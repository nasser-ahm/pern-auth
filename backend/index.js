import express from 'express';

const app = express();


app.get('/', (req, res) => {
    res.send('hello from server');
});

app.listen(5000, ()=> {
    console.log('server is runing on port 5000');
})