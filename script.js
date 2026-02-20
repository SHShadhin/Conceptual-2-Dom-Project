let thrivingList = [];
let strugglingList = [];

let total = document.getElementById('total');
let thrivingCount = document.getElementById('thrivingCount');
let strugglingCount = document.getElementById('strugglingCount');

const allCardSection = document.getElementById('allCards');
// step-1
// plant tracker count
function calculateCount() {
  total.innerText = allCardSection.children.length;
  thrivingCount.innerText = thrivingList.length;
  strugglingCount.innerText = strugglingList.length;
}
calculateCount();

// step-2
//get main tag
const mainContainer = document.querySelector('main');
// get buttons
const allFilterButton = document.getElementById('all-filter-btn');
const thrivingFilterButton = document.getElementById('thriving-filter-btn');
const strugglingFilterButton = document.getElementById('struggling-filter-btn');

// button toggling
function toggleStyle(id) {
  // remove bg black and text-white;
  allFilterButton.classList.remove('bg-black', 'text-white');
  thrivingFilterButton.classList.remove('bg-black', 'text-white');
  strugglingFilterButton.classList.remove('bg-black', 'text-white');

  // add bg-gray and text-black;
  allFilterButton.classList.add('bg-gray-300', 'text-black');
  thrivingFilterButton.classList.add('bg-gray-300', 'text-black');
  strugglingFilterButton.classList.add('bg-gray-300', 'text-black');

  // selected buttton and make it black and text white;
  const selected = document.getElementById(id);
  selected.classList.remove('bg-gray-300', 'text-black');
  selected.classList.add('bg-black', 'text-white');

  if (id == 'thriving-filter-btn') {
    allCardSection.classList.add('hidden')
    filterSection.classList.remove('hidden')
  } else if (id == 'all-filter-btn') {
    allCardSection.classList.remove('hidden')
    filterSection.classList.add('hidden');

  }
}

// step-3 main part
mainContainer.addEventListener('click', function (event) {
  console.log(event.target.classList.contains('thriving-btn'));
  
  if (event.target.classList.contains('thriving-btn')) {
    const parent = event.target.parentNode.parentNode;
    const plantName = parent.querySelector('.plantName').innerText;
    const latinName = parent.querySelector('.latinName').innerText;
    const light = parent.querySelector('.light').innerText;
    const water = parent.querySelector('.water').innerText;
    const status = parent.querySelector('.status').innerText;
    const notes = parent.querySelector('.notes').innerText;

    // console.log(plantName,latinName,light,status,water,notes)
    // create an object

    const cardinfo = {
      plantName,
      latinName,
      light,
      status: 'Thrive',
      water,
      notes,
    };

    const plantExist = thrivingList.find(
      item => item.plantName == cardinfo.plantName,
    );
    if (!plantExist) {
      thrivingList.push(cardinfo);
    }
    calculateCount();
    // console.log(thrivingList)

    parent.querySelector('.status').innerText = 'Thrive'; // change status.
    renderThriving(); // call render thriving function;
  }  else if (event.target.classList.contains('struggling-btn')) {
    const parent = event.target.parentNode.parentNode;
    const plantName = parent.querySelector('.plantName').innerText;
    const latinName = parent.querySelector('.latinName').innerText;
    const light = parent.querySelector('.light').innerText;
    const water = parent.querySelector('.water').innerText;
    const status = parent.querySelector('.status').innerText;
    const notes = parent.querySelector('.notes').innerText;

    // console.log(plantName,latinName,light,status,water,notes)
    // create an object

    const cardinfo = {
      plantName,
      latinName,
      light,
      status: 'Struggle',
      water,
      notes,
    };

    const plantExist = strugglingList.find(
      item => item.plantName == cardinfo.plantName,
    );
    if (!plantExist) {
      strugglingList.push(cardinfo);
    }
    calculateCount();
    // console.log(thrivingList)

    parent.querySelector('.status').innerText = 'Struggle'; // change status.
    renderStruggling(); // call render thriving function;
  }
});

// step-4 render thriving
const filterSection = document.getElementById('filtered-section');
function renderThriving() {
  filterSection.innerHTML = '';
  for (let thrive of thrivingList) {
    console.log(thrive);
    let div = document.createElement('div');
    div.className = 'card flex justify-between border p-8';
    div.innerHTML = `
           <!-- main part 1 -->
                <div class="space-y-6">
                    <!-- part 1 -->
                    <div>
                        <p class="plantName text-4xl">${thrive.plantName}</p>
                        <p class="latinName">Latin Name</p>
                    </div>

                    <!-- part 2 -->
                    <div class="flex gap-2">
                        <p class="light bg-gray-200 px-5">Bright Indicate</p>
                        <p class="water bg-gray-200 px-5">weekly</p>
                    </div>
                    <!-- part 3 -->
                     <p class="status">${thrive.status}</p>
                     <p class="notes">New leaf unfurling by the east window.</p>

                     <div class="flex gap-5">
                        <button class="thriving-btn bg-green-200 px-4 py-2">Thrive</button>
                        <button class="struggling-btn bg-red-200 px-4 py-2">Struggle</button>
                     </div>
                </div>

                <!-- main part 2 -->
                <div>
                    <button class="btn-delete bg-red-200 text-red-600 px-4 py-2">Delete</button>
                </div>
    `;
    filterSection.appendChild(div)
  }
}

function renderStruggling() {
  filterSection.innerHTML = '';
  for (let struggling of strugglingList) {
    // console.log(thrive);
    let div = document.createElement('div');
    div.className = 'card flex justify-between border p-8';
    div.innerHTML = `
           <!-- main part 1 -->
                <div class="space-y-6">
                    <!-- part 1 -->
                    <div>
                        <p class="plantName text-4xl">${struggling.plantName}</p>
                        <p class="latinName">Latin Name</p>
                    </div>

                    <!-- part 2 -->
                    <div class="flex gap-2">
                        <p class="light bg-gray-200 px-5">Bright Indicate</p>
                        <p class="water bg-gray-200 px-5">weekly</p>
                    </div>
                    <!-- part 3 -->
                     <p class="status">${struggling.status}</p>
                     <p class="notes">New leaf unfurling by the east window.</p>

                     <div class="flex gap-5">
                        <button class="thriving-btn bg-green-200 px-4 py-2">Thrive</button>
                        <button class="struggling-btn bg-red-200 px-4 py-2">Struggle</button>
                     </div>
                </div>

                <!-- main part 2 -->
                <div>
                    <button class="btn-delete bg-red-200 text-red-600 px-4 py-2">Delete</button>
                </div>
    `;
    filterSection.appendChild(div);
  }
}
