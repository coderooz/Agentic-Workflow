function getComputerSpecs() {
  const specs = {
    cpu: 'Intel Core i7-12700K',
    ram: '32GB DDR5',
    storage: '1TB NVMe SSD',
    graphics: 'NVIDIA RTX 4080'
  };
  
  document.getElementById('cpu').textContent = specs.cpu;
  document.getElementById('ram').textContent = specs.ram;
  document.getElementById('storage').textContent = specs.storage;
  document.getElementById('graphics').textContent = specs.graphics;
}

getComputerSpecs();