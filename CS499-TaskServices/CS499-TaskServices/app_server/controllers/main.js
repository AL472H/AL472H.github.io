const index = (req, res) => {
  res.render('index', {
    title: 'Task Services — CS 499 Full-Stack Application',
  });
};

module.exports = { index };
