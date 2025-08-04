db.persons.aggregate([
  { $match: { gender: "female" } },
  { $group: { _id: { state: "$location.state" }, totalPersons: { $sum: 1 } } },
  { $sort: { totalPersons: -1 } },
]);

db.persons.aggregate([
  {
    $project: {
      _id: 0,
      gender: 1,
      fullName: { $concat: ["$name.first", " ", "$name.last"] },
    },
  },
]);

db.persons.aggregate([
  {
    $project: {
      _id: 0,
      gender: 1,
      fullName: { $concat: ["$name.first ", " ", "$name.last"] },
    },
  },
]);
db.persons.aggregate([
  {
    $project: {
      birthdate: { $convert: { input: "$dob.date", to: "date" } },
    },
  },
]);
db.zamm.aggregate([
  { $match: { name: "arun" } },
  { $project: { _id: 0, speclity: "$hobbies.cricket" } },
]);
db.zamm.aggregate([{ $push: "$hobbies" }]);
db.zamm.aggregate([{ $group: { _id: { hobbies: { $push: "$hobbies" } } } }]);

db.persons.aggregate([
  {
    $bucket: {
      groupBy: "$dob.age",
      boundaries: [18, 30, 40, 60, 120],
      output: {
        numpersons: { $sum: 1 },
        averageAge: { $avg: "$dob.age" },
      },
    },
  },
]);
db.persons.aggregate([
  {
    $bucketAuto: {
      groupBy: "$dob.age",
      buckets: 5,
      output: {
        numpersons: { $sum: 1 },
        averageAge: { $avg: "$dob.age" },
      },
    },
  },
]);

db.persons.aggregate([
  { $project: { _id: 0, name: 1, birthdate: { $toDate: "$dob.date" } } },
  { $sort: { birthdate: 1 } },
]);

db.zamm.aggregate([
  {
    $project: {
      _id: 1,
      title: 1,
      ownerName: 1,
      languages: 1,
      rating: 1,
      "$licenseInfo.name": 1,
      displayTitle: 1,
    },
  },
]);

db.persons.aggregate([
  { $match: { displayTitle: "" } },
  {
    $group: {
      _id: 1,
      title: 1,
      ownerName: 1,
      languages: 1,
      rating: 1,
      "$licenseInfo.name": 1,
      displayTitle: 1,
    },
  },
]);

db.zamm.aggregate([
  { $match: { title: /simple/ } },
  {
    $project: {
      _id: 0,
      title: 1,
      ownerName: 1,
      languages: 1,
      rating: 1,
      "licenseInfo.name": 1,
      displayTitle: 1,
    },
  },
]);
