//API---application programming interface

fetch('https://fakestoreapi.com/products')
  .then(function(response){
    return response.json()
  })
  .then(function(data){
    console.log(data);
  })