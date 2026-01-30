  // fetch("https://jsonplaceholder.typicode.com/posts/1").then(
        //     //after promise has been responded to.
        //     function(response) {
        //         console.log(response)
        //         if(response.status==200){
        //             response.json().then(function(data) {
        //                 console.log(data)
        //             })
        //         }
        //         else {
        //             alert("Data Not Found")
        //         }

        //     }
        // )


        console.log("Before");
          async function fn(){
            const response = await fetch(
                "https://jsonplaceholder.typicode.com/posts/1"
            )
            const jsonData = await response.json();
            console.log("Bottom of function");
            console.log(jsonData);
          }

          fn();
          console.log("After");