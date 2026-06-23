// const express = require('express');

// const app = express();
// app.use(express.json());

// app.get('/', (req, res) => {
//   res.status(200).json({
//     status: 'success',
//     data: {}
//   });
// });

// app.post('/', (req, res) => {
//   res.status(200).json({
//     status: 'success',
//     data: req.body
//   });
// });

// app
//   .route('/')
//   .get()
//   .post();

// const tourRouter = express.Router();
// tourRouter
//   .route('/')
//   .get()
//   .post()
//   .patch();
// tourRouter
//   .route('/:id')
//   .get()
//   .post()
//   .patch();
// app.use('/api/v1/tours', tourRouter);

// const port = 3000;
// app.listen(port, () => {
//   console.log(`app runing on port:${port}`);
// });
