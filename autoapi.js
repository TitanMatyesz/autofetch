fetch("https://surveys-5jvt.onrender.com/api/cars/")
    .then(r => r.json())
    .then(data => {
        data.forEach(d => {
            console.log(d);
        });
    })
    .catch(error => {
        console.log("Hiba történt:", error);
    });
