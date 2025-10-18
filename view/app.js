var app = angular.module("spaApp", ["ngRoute"]);

app.config(function($routeProvider) {
  $routeProvider
    .when("/", {
      templateUrl: "views/dashboard.html",
      controller: "DashboardController"
    })
    .when("/view", {
      templateUrl: "views/viewProfile.html",
      controller: "ViewController"
    })
    .when("/edit", {
      templateUrl: "views/editProfile.html",
      controller: "EditController"
    })
    .otherwise({
      redirectTo: "/"
    });
});

// ------------------- SERVICE -------------------
app.service("UserService", function($http) {
  const API_BASE = "http://localhost:5000/api/users";

  // Fetch all users
  this.getUsers = function() {
    return $http.get(API_BASE);
  };

  // Fetch one user by ID
  this.getUserById = function(id) {
    return $http.get(`${API_BASE}/${id}`);
  };

  // Update user
  this.updateUser = function(id, userData) {
    return $http.put(`${API_BASE}/${id}`, userData);
  };

  // Add user (optional)
  this.addUser = function(userData) {
    return $http.post(API_BASE, userData);
  };
});

// ------------------- CONTROLLERS -------------------

// Dashboard controller
app.controller("DashboardController", function($scope, UserService) {
  UserService.getUsers().then(function(response) {
    $scope.users = response.data;
  });
});

// View profile controller
app.controller("ViewController", function($scope, UserService) {
  // For demo: load the first user
  UserService.getUsers().then(function(response) {
    $scope.user = response.data[0];
  });
});

// Edit profile controller
app.controller("EditController", function($scope, UserService) {
  // Load first user for demo (you can add ID selection later)
  UserService.getUsers().then(function(response) {
    $scope.user = angular.copy(response.data[0]);
  });

  // Save updated user
  $scope.saveProfile = function() {
    UserService.updateUser($scope.user._id, $scope.user)
      .then(function(response) {
        alert(response.data.message || "✅ Profile updated successfully!");
      })
      .catch(function(error) {
        console.error(error);
        alert("❌ Failed to update profile. Check console for details.");
      });
  };
});