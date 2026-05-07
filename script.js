fetch('https://randomuser.me/api/')

    .then((raw) => raw.json())

    .then((data) => {
        data.results.forEach(function (user) {
            console.log(user)

            // card div
            const Card = document.createElement("div")
            Card.className = " Card bg-white shadow-lg rounded-2xl p-6 w-80 text-center"

            // img
            const img = document.createElement("img")
            img.className = "w-24 h-24 mx-auto rounded-full border-4 border-gray-200"
            img.src = user.picture.large

            // h2 
            const h2 = document.createElement("h2")
            h2.className = "mt-4 text-xl font-semibold text-gray-800"
            h2.textContent = user.name.first

            // p gender

            const gender = document.createElement("p")
            gender.className = "text-gray-500 text-sm"
            gender.textContent = user.gender


            // p bio
            const bio = document.createElement("p")
            bio.className = "text-gray-500 text-sm"
            bio.textContent = user.location.city


            // button div

            const button1 = document.createElement("div")
            button1.className = " button-1 mt-5 flex justify-center gap-3"

            // follow button

            const follow = document.createElement("button")
            follow.className = "follow bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
            follow.textContent = "follow now"

            // message button 


            const message = document.createElement("button")
            message.className = " message bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300 transition"
            message.textContent = "message me"

            // now append it all

            button1.appendChild(follow)
            button1.appendChild(message)


            Card.appendChild(img)
            Card.appendChild(h2)

            Card.appendChild(gender)
            Card.appendChild(bio)
            Card.appendChild(button1)

            document.querySelector(".parent").appendChild(Card)








        })
    })  