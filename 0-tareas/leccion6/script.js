$(document).ready(function () {

    const SALDO_INICIAL = 250000;

    const contactosIniciales = [
        { nombre: 'Camila Pérez', alias: 'camila.wallet', cbu: '1234567890' },
        { nombre: 'Juan Soto', alias: 'juan.soto', cbu: '9876543210' },
        { nombre: 'María López', alias: 'maria.lopez', cbu: '1122334455' }
    ];

    const transaccionesIniciales = [
        { tipo: 'compra', descripcion: 'Compra en supermercado', monto: 25990, fecha: '2026-06-20' },
        { tipo: 'deposito', descripcion: 'Depósito realizado', monto: 50000, fecha: '2026-06-21' },
        { tipo: 'transferencia_recibida', descripcion: 'Transferencia recibida de Camila', monto: 30000, fecha: '2026-06-22' },
        { tipo: 'compra', descripcion: 'Compra online', monto: 12990, fecha: '2026-06-23' },
        { tipo: 'deposito', descripcion: 'Depósito en cuenta', monto: 100000, fecha: '2026-06-24' }
    ];

    inicializarLocalStorage();

    function inicializarLocalStorage() {
        if (localStorage.getItem('saldo') === null) {
            localStorage.setItem('saldo', SALDO_INICIAL);
        }

        if (localStorage.getItem('contactos') === null) {
            localStorage.setItem('contactos', JSON.stringify(contactosIniciales));
        }

        if (localStorage.getItem('transacciones') === null) {
            localStorage.setItem('transacciones', JSON.stringify(transaccionesIniciales));
        }
    }

    function obtenerSaldo() {
        let saldo = parseFloat(localStorage.getItem('saldo'));
        return isNaN(saldo) ? SALDO_INICIAL : saldo;
    }

    function guardarSaldo(nuevoSaldo) {
        localStorage.setItem('saldo', nuevoSaldo);
    }

    function formatearMonto(monto) {
        return '$' + Number(monto).toLocaleString('es-CL');
    }

    function obtenerFechaActual() {
        let fecha = new Date();
        return fecha.toISOString().split('T')[0];
    }

    function obtenerContactos() {
        return JSON.parse(localStorage.getItem('contactos')) || [];
    }

    function guardarContactos(contactos) {
        localStorage.setItem('contactos', JSON.stringify(contactos));
    }

    function obtenerTransacciones() {
        return JSON.parse(localStorage.getItem('transacciones')) || [];
    }

    function guardarTransacciones(transacciones) {
        localStorage.setItem('transacciones', JSON.stringify(transacciones));
    }

    function agregarTransaccion(tipo, descripcion, monto) {
        let transacciones = obtenerTransacciones();

        transacciones.unshift({
            tipo: tipo,
            descripcion: descripcion,
            monto: monto,
            fecha: obtenerFechaActual()
        });

        guardarTransacciones(transacciones);
    }

    function mostrarAlerta(contenedor, tipo, mensaje) {
        $(contenedor).html(`
            <div class="alert alert-${tipo} text-center" role="alert">
                ${mensaje}
            </div>
        `);
    }

    // LOGIN
    if ($('#loginForm').length > 0) {
        $('#loginForm').submit(function (event) {
            event.preventDefault();

            let email = $('#email').val().trim();
            let password = $('#password').val().trim();

            $('#alertContainer').html('');

            if (email === '' || password === '') {
                mostrarAlerta('#alertContainer', 'danger', 'Debe ingresar email y contraseña.');
            } else {
                mostrarAlerta('#alertContainer', 'success', 'Inicio de sesión exitoso. Redirigiendo al menú principal...');

                setTimeout(function () {
                    window.location.href = 'menu.html';
                }, 1500);
            }
        });
    }

    // MENÚ PRINCIPAL
    if ($('#saldoMenu').length > 0) {
        $('#saldoMenu').text(formatearMonto(obtenerSaldo()));

        $('#btnDepositar').click(function () {
            mostrarMensajeYRedirigir('Redirigiendo a Depositar...', 'deposit.html');
        });

        $('#btnEnviarDinero').click(function () {
            mostrarMensajeYRedirigir('Redirigiendo a Enviar Dinero...', 'sendmoney.html');
        });

        $('#btnUltimosMovimientos').click(function () {
            mostrarMensajeYRedirigir('Redirigiendo a Últimos Movimientos...', 'transactions.html');
        });
    }

    function mostrarMensajeYRedirigir(mensaje, pagina) {
        mostrarAlerta('#messageContainer', 'info', mensaje);

        setTimeout(function () {
            window.location.href = pagina;
        }, 1500);
    }

    // DEPÓSITO
    if ($('#depositForm').length > 0) {
        $('#saldoActual').text(formatearMonto(obtenerSaldo()));

        $('#depositForm').submit(function (event) {
            event.preventDefault();

            let montoDeposito = parseFloat($('#montoDeposito').val());

            $('#alert-container').html('');
            $('#deposit-message').html('');

            if (isNaN(montoDeposito) || montoDeposito <= 0) {
                mostrarAlerta('#alert-container', 'danger', 'Debe ingresar un monto válido para depositar.');
                return;
            }

            let nuevoSaldo = obtenerSaldo() + montoDeposito;
            guardarSaldo(nuevoSaldo);
            agregarTransaccion('deposito', 'Depósito realizado', montoDeposito);

            $('#saldoActual').text(formatearMonto(nuevoSaldo));

            $('#deposit-message').html(`
                <p class="text-center text-success">
                    Monto depositado: <strong>${formatearMonto(montoDeposito)}</strong>
                </p>
            `);

            mostrarAlerta('#alert-container', 'success', 'Depósito realizado correctamente. Redirigiendo al menú principal...');

            $('#depositForm')[0].reset();

            setTimeout(function () {
                window.location.href = 'menu.html';
            }, 2000);
        });
    }

    // ENVIAR DINERO
    if ($('#searchForm').length > 0) {
        let selectedContact = null;

        mostrarContactos(obtenerContactos());

        $('#btnShowContactForm').click(function () {
            $('#newContactFormContainer').slideDown();
        });

        $('#btnCancelContact').click(function () {
            $('#newContactFormContainer').slideUp();
            $('#newContactForm')[0].reset();
            $('#send-alert-container').html('');
        });

        $('#newContactForm').submit(function (event) {
            event.preventDefault();

            let nombre = $('#contactName').val().trim();
            let alias = $('#contactAlias').val().trim();
            let cbu = $('#contactCbu').val().trim();

            $('#send-alert-container').html('');

            if (nombre === '' || alias === '' || cbu === '') {
                mostrarAlerta('#send-alert-container', 'danger', 'Todos los campos son obligatorios.');
                return;
            }

            if (!/^[0-9]{10,22}$/.test(cbu)) {
                mostrarAlerta('#send-alert-container', 'danger', 'El CBU debe contener solo números y tener entre 10 y 22 dígitos.');
                return;
            }

            let contactos = obtenerContactos();
            let existeCbu = contactos.some(function (contacto) {
                return contacto.cbu === cbu;
            });

            if (existeCbu) {
                mostrarAlerta('#send-alert-container', 'danger', 'Ya existe un contacto con ese CBU.');
                return;
            }

            contactos.push({
                nombre: nombre,
                alias: alias,
                cbu: cbu
            });

            guardarContactos(contactos);
            mostrarContactos(contactos);

            mostrarAlerta('#send-alert-container', 'success', 'Contacto agregado correctamente.');

            $('#newContactForm')[0].reset();
            $('#newContactFormContainer').slideUp();
        });

        $('#searchForm').submit(function (event) {
            event.preventDefault();

            let textoBusqueda = $('#searchContact').val().trim().toLowerCase();
            let contactos = obtenerContactos();

            if (textoBusqueda !== '') {
                contactos = contactos.filter(function (contacto) {
                    return contacto.nombre.toLowerCase().includes(textoBusqueda) ||
                           contacto.alias.toLowerCase().includes(textoBusqueda);
                });
            }

            mostrarContactos(contactos);
            $('#sendMoneyContainer').slideUp();
            $('#confirmationMessage').html('');
            selectedContact = null;
        });

        $(document).on('click', '.contact-item', function () {
            let cbu = $(this).data('cbu').toString();
            let contactos = obtenerContactos();

            selectedContact = contactos.find(function (contacto) {
                return contacto.cbu === cbu;
            });

            if (!selectedContact) {
                mostrarAlerta('#send-alert-container', 'danger', 'No se pudo seleccionar el contacto.');
                return;
            }

            $('.contact-item').removeClass('active');
            $(this).addClass('active');

            $('#selectedContactText').text(
                'Contacto seleccionado: ' + selectedContact.nombre + ' (' + selectedContact.alias + ')'
            );

            $('#sendMoneyContainer').slideDown();
            $('#confirmationMessage').html('');
        });

        $('#btnSendMoney').click(function () {
            let monto = parseFloat($('#amountToSend').val());
            let saldoActual = obtenerSaldo();

            $('#send-alert-container').html('');
            $('#confirmationMessage').html('');

            if (selectedContact === null) {
                mostrarAlerta('#send-alert-container', 'danger', 'Debe seleccionar un contacto.');
                return;
            }

            if (isNaN(monto) || monto <= 0) {
                mostrarAlerta('#send-alert-container', 'danger', 'Debe ingresar un monto válido.');
                return;
            }

            if (monto > saldoActual) {
                mostrarAlerta('#send-alert-container', 'danger', 'No tienes saldo suficiente para realizar el envío.');
                return;
            }

            let nuevoSaldo = saldoActual - monto;
            guardarSaldo(nuevoSaldo);
            agregarTransaccion('transferencia_enviada', 'Envío a ' + selectedContact.nombre, monto);

            $('#confirmationMessage').html(`
                <div class="alert alert-success text-center" role="alert">
                    El envío de ${formatearMonto(monto)} a ${selectedContact.nombre} se realizó con éxito.
                </div>
            `);

            $('#amountToSend').val('');
            $('#sendMoneyContainer').slideUp();
            $('.contact-item').removeClass('active');
            selectedContact = null;
        });
    }

    function mostrarContactos(contactos) {
        $('#contactList').html('');

        if (contactos.length === 0) {
            $('#contactList').html(`
                <li class="list-group-item text-center text-muted">
                    No se encontraron contactos.
                </li>
            `);
            return;
        }

        contactos.forEach(function (contacto) {
            $('#contactList').append(`
                <li class="list-group-item contact-item" data-cbu="${contacto.cbu}" style="cursor: pointer;">
                    <strong>${contacto.nombre}</strong><br>
                    <small>Alias: ${contacto.alias}</small><br>
                    <small>CBU: ${contacto.cbu}</small>
                </li>
            `);
        });
    }

    // ÚLTIMOS MOVIMIENTOS
    if ($('#transactionsList').length > 0) {
        mostrarUltimosMovimientos('todos');

        $('#filterType').change(function () {
            let filtro = $(this).val();
            mostrarUltimosMovimientos(filtro);
        });
    }

    function mostrarUltimosMovimientos(filtro) {
        $('#transactionsList').html('');

        let transacciones = obtenerTransacciones();

        if (filtro !== 'todos') {
            transacciones = transacciones.filter(function (transaccion) {
                return transaccion.tipo === filtro;
            });
        }

        if (transacciones.length === 0) {
            $('#transactionsList').html(`
                <li class="list-group-item text-center text-muted">
                    No existen movimientos para el tipo seleccionado.
                </li>
            `);
            return;
        }

        transacciones.forEach(function (transaccion) {
            let tipoLegible = getTipoTransaccion(transaccion.tipo);
            let claseMonto = obtenerClaseMonto(transaccion.tipo);
            let signo = obtenerSignoMonto(transaccion.tipo);

            $('#transactionsList').append(`
                <li class="list-group-item">
                    <div class="d-flex justify-content-between align-items-center">
                        <div>
                            <strong>${transaccion.descripcion}</strong><br>
                            <small>Tipo: ${tipoLegible}</small><br>
                            <small>Fecha: ${transaccion.fecha}</small>
                        </div>

                        <span class="${claseMonto} font-weight-bold">
                            ${signo}${formatearMonto(transaccion.monto)}
                        </span>
                    </div>
                </li>
            `);
        });
    }

    function getTipoTransaccion(tipo) {
        if (tipo === 'compra') {
            return 'Compra';
        } else if (tipo === 'deposito') {
            return 'Depósito';
        } else if (tipo === 'transferencia_recibida') {
            return 'Transferencia recibida';
        } else if (tipo === 'transferencia_enviada') {
            return 'Transferencia enviada';
        } else {
            return 'Movimiento';
        }
    }

    function obtenerClaseMonto(tipo) {
        if (tipo === 'compra' || tipo === 'transferencia_enviada') {
            return 'text-danger';
        } else {
            return 'text-success';
        }
    }

    function obtenerSignoMonto(tipo) {
        if (tipo === 'compra' || tipo === 'transferencia_enviada') {
            return '-';
        } else {
            return '+';
        }
    }

});
