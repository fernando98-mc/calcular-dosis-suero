const calcularGoteo = () => {
  const volumen = parseFloat(document.getElementById('volumen').value);
  const factor = parseFloat(document.getElementById('factor').value);
  const tiempoHoras = parseFloat(document.getElementById('tiempo').value);

  if (!volumen || !factor || !tiempoHoras || tiempoHoras <= 0) {
    alertify.alert('Error', 'Ingresa todos los valores correctamente');
    return;
  }

  const tiempoMin = tiempoHoras * 60;
  const gotasMin = (volumen * factor) / tiempoMin;

  let mensaje = `${gotasMin.toFixed(2)} gotas por minuto`;

  if (gotasMin < 1) {
    const segundos = (60 / gotasMin).toFixed(0);
    mensaje += `<br>≈ 1 gota cada ${segundos} segundos`;
  }

  // Mostrar resultado
  alertify.alert('Aproximadamente son ', mensaje);
};

const limpiarCampos = () => {
  document.getElementById('volumen').value = '';
  document.getElementById('factor').value = '20';
  document.getElementById('tiempo').value = '';
  //document.getElementById('resultado').textContent = '';
};

document
  .getElementById('btnCalcular')
  .addEventListener('click', calcularGoteo);

document
  .getElementById('btnLimpiar')
  .addEventListener('click', limpiarCampos);
