angular.module('studentApp', [])
.controller('StudentCtrl', function ($scope) {
  $scope.students = [
    { name: 'Ravi', roll: 3 },
    { name: 'Amit', roll: 1 },
    { name: 'Neha', roll: 2 },
    { name: 'Sita', roll: 5 },
    { name: 'Anil', roll: 4 }
  ];
});
