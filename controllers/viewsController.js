const Tour = require('../models/tourModel');
const catchAsync = require('../utils/catchAsync');

exports.getOverview = catchAsync(async (req, res, next) => {
  const tours = await Tour.find({ secretTour: { $ne: false } });

  res.status(200).render('overview', {
    title: 'All Tours',
    tours
  });
});

exports.getTour = catchAsync(async (req, res, next) => {
  const query = await Tour.find({ slug: req.params.slug }).populate({
    path: 'reviews',
    select: 'review user rating'
  });
  const tour = await query[0];
  // console.log(tour);

  res.status(200).render('tour', { title: tour.name, tour });
});

exports.getLoginForm = catchAsync(async (req, res) => {
  res.status(200).render('login', {
    title: 'Log into your account'
  });
});

exports.getAccount = (req, res, next) => {
  const name = req.body.name;
  const email = req.body.email;
  res.status(200).render('account', {
    title: 'Your Account',
    name,
    email
  });
};
