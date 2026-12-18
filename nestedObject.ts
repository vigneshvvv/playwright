let userDetails = {
    "id": 1,
    "firstName": "Emily",
    "lastName": "Johnson",
    "maidenName": "Smith",
    "age": 29,
    "address": {
        "address": "626 Main Street",
        "city": "Phoenix",
        "state": "Mississippi",
        "coordinates": {
          "lat": -77.16213,
          "lng": -92.084824
        }
    }
}

console.log(userDetails.address.city)
console.log(userDetails.address.coordinates.lat);

