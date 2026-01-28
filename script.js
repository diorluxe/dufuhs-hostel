    // ====== PORTAL ACCESS ======
    document.getElementById('enterPortalBtn').addEventListener('click', () => {
      document.querySelector('.hero-section').style.display = 'none';
      document.querySelector('.quick-links').style.display = 'none';
      document.querySelector('.features-section').style.display = 'none';
      document.querySelector('.portal-access').style.display = 'none';
      document.getElementById('loginContainer').style.display = 'flex';
    });

    // ====== LOGIN LOGIC ======
    const loginBtn = document.getElementById('loginBtn');
    let currentReg = null;
    loginBtn.addEventListener('click', () => {
      const reg = document.getElementById('regNo').value.trim();
      const loginError = document.getElementById('loginError');
      const regex = /^dufuhs\/[a-zA-Z]+\/\d{4}\/\d+$/i; // dufuhs/department/year/regno

      if(regex.test(reg)){
        currentReg = reg;
        document.getElementById('loginContainer').style.display = 'none';
        document.getElementById('hostelChoice').style.display = 'flex';
      } else {
        loginError.style.display = 'block';
      }
    });

    // ====== HOSTEL DATA ======
    const hostels = [
      { name: "Hostel A (Girls)", id: "A", type: "girls" },
      { name: "Hostel B (Girls)", id: "B", type: "girls" },
      { name: "Hostel E (Girls)", id: "E", type: "girls" },
      { name: "Hostel C (Boys)", id: "C", type: "boys" },
      { name: "Hostel D (Boys)", id: "D", type: "boys" }
    ];
    const floors = [1,2,3,4];
    const rooms = Array.from({length:17}, (_,i)=>201+i);
    let selectedRooms = new Set();
    let pendingSelection = null;
    let selectedHostel = null;
    let selectedFloor = null;
    const container = document.getElementById("hostels-container");

    // ====== RENDER HOSTELS AFTER SELECTION ======
    function renderHostels(type){
      container.innerHTML = '';
      selectedHostel = null;
      selectedFloor = null;

      const title = document.createElement("div");
      title.className = "hostel-title";
      title.textContent = `Select ${type === 'girls' ? 'Girls' : 'Boys'} Hostel`;
      container.appendChild(title);

      const grid = document.createElement("div");
      grid.className = "hostel-grid";

      hostels.filter(h=>h.type===type).forEach(hostel=>{
        const card = document.createElement("div");
        card.className = `hostel-card ${type}`;
        card.tabIndex = 0;
        card.setAttribute("role", "button");
        card.setAttribute("aria-label", `Select ${hostel.name}`);
        card.innerHTML = `
          <h4>${hostel.name}</h4>
          <p>4 Floors Available</p>
          <button class="select-btn">Select Hostel</button>
        `;
        // Make entire card clickable
        const handleCardClick = (e) => {
          // Prevent event bubbling if it came from the button
          if (e.target.closest('.select-btn')) {
            return;
          }
          renderFloors(hostel);
        };

        card.addEventListener("click", handleCardClick);
        card.addEventListener("keydown", (e)=>{
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            renderFloors(hostel);
          }
        });
        card.querySelector(".select-btn").addEventListener("click", ()=>renderFloors(hostel));
        grid.appendChild(card);
      });
      container.appendChild(grid);

      document.getElementById('mainContent').style.display = 'block';
      document.getElementById('hostelChoice').style.display = 'none';
    }

    // ====== RENDER FLOORS FOR SELECTED HOSTEL ======
    function renderFloors(hostel){
      selectedHostel = hostel;
      container.innerHTML = '';

      const backBtn = document.createElement("button");
      backBtn.className = "back-btn";
      backBtn.textContent = "← Back to Hostels";
      backBtn.addEventListener("click", ()=>renderHostels(hostel.type));
      container.appendChild(backBtn);

      const title = document.createElement("div");
      title.className = "hostel-title";
      title.textContent = `Select Floor - ${hostel.name}`;
      container.appendChild(title);

      const grid = document.createElement("div");
      grid.className = "floor-grid";

      floors.forEach(floor=>{
        const card = document.createElement("div");
        card.className = "floor-card";
        card.tabIndex = 0;
        card.setAttribute("role", "button");
        card.setAttribute("aria-label", `Select Floor ${floor}`);
        card.innerHTML = `
          <h4>Floor ${floor}</h4>
          <p>17 Rooms Available</p>
          <button class="select-btn">Select Floor</button>
        `;
        // Make entire card clickable
        const handleFloorCardClick = (e) => {
          // Prevent event bubbling if it came from the button
          if (e.target.closest('.select-btn')) {
            return;
          }
          renderRooms(hostel, floor);
        };

        card.addEventListener("click", handleFloorCardClick);
        card.addEventListener("keydown", (e)=>{
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            renderRooms(hostel, floor);
          }
        });
        card.querySelector(".select-btn").addEventListener("click", ()=>renderRooms(hostel, floor));
        grid.appendChild(card);
      });
      container.appendChild(grid);
    }

    // ====== RENDER ROOMS FOR SELECTED FLOOR ======
    function renderRooms(hostel, floor){
      selectedFloor = floor;
      container.innerHTML = '';

      const backBtn = document.createElement("button");
      backBtn.className = "back-btn";
      backBtn.textContent = "← Back to Floors";
      backBtn.addEventListener("click", ()=>renderFloors(hostel));
      container.appendChild(backBtn);

      const title = document.createElement("div");
      title.className = "hostel-title";
      title.textContent = `Select Room - ${hostel.name} - Floor ${floor}`;
      container.appendChild(title);

      const grid = document.createElement("div");
      grid.className = "room-grid";

      rooms.forEach(roomNo=>{
        const roomId = `${hostel.id}-${floor}-${roomNo}`;
        const card = document.createElement("div");
        card.className = "room-card";
        card.tabIndex = 0;
        card.setAttribute("data-room-id", roomId);
        card.innerHTML = `
          <h4>Room ${roomNo}</h4>
          <p>Block: ${hostel.id}</p>
          <p>Floor: ${floor}</p>
          <p>Beds: 8</p>
          <p>Availability: <strong>Available</strong></p>
          <button class="select-btn">Select</button>
        `;
        card.querySelector(".select-btn").addEventListener("click", ()=>openModal(card));
        card.addEventListener("keydown",(e)=>{ if(e.key==="Enter") openModal(card)});
        grid.appendChild(card);
      });
      container.appendChild(grid);
    }

    document.querySelectorAll('.hostelBox').forEach(box=>{
      box.addEventListener('click',()=>renderHostels(box.dataset.type));
    });

    // ====== MODAL LOGIC ======
    const modalBackdrop = document.getElementById("modalBackdrop");
    const modalText = document.getElementById("modalText");
    const confirmBtn = document.getElementById("confirmBtn");
    const cancelBtn = document.getElementById("cancelBtn");

    function openModal(card){
      pendingSelection = card;
      const roomId = card.getAttribute("data-room-id");
      modalText.textContent = `Confirm selection of room ${roomId.replace(/-/g," ")}`;
      modalBackdrop.style.display = "flex";
    }

    function closeModal(){
      modalBackdrop.style.display = "none";
      pendingSelection = null;
    }

    confirmBtn.addEventListener("click",()=>{
      if(!pendingSelection) return;
      const roomId = pendingSelection.getAttribute("data-room-id");
      selectedRooms.add(roomId);
      pendingSelection.classList.add("disabled");
      const btn = pendingSelection.querySelector("button");
      btn.textContent="Selected";
      btn.classList.add("selected");
      closeModal();
      // show print overlay with a reservation/index number
      showPrintOverlay(roomId);
    });

    cancelBtn.addEventListener("click",closeModal);
    modalBackdrop.addEventListener("click",(e)=>{if(e.target===modalBackdrop) closeModal()});

    // ====== PRINT OVERLAY / ACCESS LOCK ======
    let reservationCounter = 1;
    const printOverlay = document.getElementById('printOverlay');
    const selectionIndexEl = document.getElementById('selectionIndex');
    const printBtn = document.getElementById('printBtn');
    const finishBtn = document.getElementById('finishBtn');
    const accessBlocked = document.getElementById('accessBlocked');

    function generateIndex(){
      // simple unique reservation index
      const id = 'RES-' + (Date.now().toString().slice(-6)) + '-' + (reservationCounter++);
      return id;
    }

    let lastReservation = null;
    function showPrintOverlay(roomId){
      const idx = generateIndex();
      selectionIndexEl.textContent = idx + ' — ' + roomId.replace(/-/g,' ');
      printOverlay.style.display = 'flex';
      lastReservation = { resId: idx, roomId: roomId, reg: currentReg };
    }

    function disableAccess(){
      // hide interactive areas and show blocked message
      printOverlay.style.display = 'none';
      document.getElementById('mainContent').style.display = 'none';
      accessBlocked.style.display = 'flex';
    }

    printBtn.addEventListener('click', ()=>{
      // populate print sheet with logo, reg and room
      if(!lastReservation) return;
      const ps = document.getElementById('printSheet');
      document.getElementById('printReg').textContent = lastReservation.reg || '-';
      document.getElementById('printRoom').textContent = lastReservation.roomId.replace(/-/g,' ');
      document.getElementById('printRes').textContent = lastReservation.resId;
      ps.style.display = 'block';

      // call native print then lock access
      window.print();

      // hide print sheet and lock access
      ps.style.display = 'none';
      disableAccess();
    });

    finishBtn.addEventListener('click', ()=>{
      // user can finish without printing
      disableAccess();
    });
