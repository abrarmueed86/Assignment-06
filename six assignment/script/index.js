const allPlants = () => {
    fetch("https://openapi.programming-hero.com/api/plants")
        .then(res => res.json())
        .then((json) => displayPlants(json.plants))
}

const displayPlants = (plants) => {
    const plantsContainer = document.getElementById("plants-container")
    plantsContainer.innerHTML = ""

    for (let plant of plants) {

        //console.log(plants)

        const card = document.createElement("div")
        card.innerHTML = `
            <div class="card bg-base-100  shadow-sm p-4">
                        <figure class="  mb-3">
                            <img src="${plant.image}" class='h-36 w-full object-cover' alt="${plant.name}" />
                            
                        </figure>
                <div class="space-y-2">
                            <h2 class="card-title">
                            ${plant.name}
                            </h2>
                            <p class='text-xs'>${plant.description.split(" ").slice(0, 10).join(" ")}</p>

                        <div class="flex justify-between">
                            <div class="badge font-semibold text-[#15803D] bg-[#DCFCE7] rounded-3xl">
                            ${plant.category}
                            </div>
                            <div class="font-semibold">
                                ৳${plant.price}
                            </div>
                        </div>
                    <div class="card-actions justify-end">
                        <button class="btn text-white w-full rounded-3xl bg-[#15803D]">Add to Cart</button>
                    </div>
                </div>
             </div>
        `

        