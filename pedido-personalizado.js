/* Prepara una consulta personalizada sin guardar datos del formulario. */
(function () {
    'use strict';

    const form = document.getElementById('customOrderForm');
    if (!form) return;

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        const datos = new FormData(form);
        const lineas = [
            'Hola, quiero consultar por un pedido personalizado.',
            `Referencia o diseño: ${datos.get('modelo')}`,
            `Color deseado: ${String(datos.get('color') || '').trim()}`,
            `Estilo o cambios: ${String(datos.get('estilo') || '').trim()}`
        ];
        const ajuste = String(datos.get('ajuste') || '').trim();
        if (ajuste) lineas.push(`Medidas o preferencia de ajuste: ${ajuste}`);
        lineas.push('Por favor, confirmen disponibilidad, precio y opciones de ajuste antes de tomar el pedido.');

        const url = `https://wa.me/573123852575?text=${encodeURIComponent(lineas.join('\n'))}`;
        window.open(url, '_blank', 'noopener,noreferrer');
    });
})();
