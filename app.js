
let db;
const request = indexedDB.open('patientDB', 1);

request.onupgradeneeded = function(e) {
  db = e.target.result;
  const store = db.createObjectStore('patients', { keyPath: 'id', autoIncrement: true });
  store.createIndex('name', 'name', { unique: false });
};

request.onsuccess = function(e) {
  db = e.target.result;
  loadPatients();
};

function loadPatients() {
  const tx = db.transaction('patients', 'readonly');
  const store = tx.objectStore('patients');
  const req = store.getAll();
  req.onsuccess = function() {
    const patientList = document.getElementById('patientList');
    patientList.innerHTML = '';
    req.result.forEach(p => {
      const div = document.createElement('div');
      div.className = 'patient-card';
      div.innerHTML = `<strong>${p.name}</strong><br>${p.phone}`;
      patientList.appendChild(div);
    });
  };
}

document.getElementById('addPatientBtn').addEventListener('click', () => {
  const name = prompt('Patient Name:');
  const phone = prompt('Phone Number:');
  if(name && phone){
    const tx = db.transaction('patients', 'readwrite');
    tx.objectStore('patients').add({ name, phone });
    tx.oncomplete = () => loadPatients();
  }
});

// Register service worker
if('serviceWorker' in navigator) {
  navigator.serviceWorker.register('service-worker.js');
}
