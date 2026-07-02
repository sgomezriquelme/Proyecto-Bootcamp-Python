$(document).ready(function () {

    $('#loginForm').submit(function (event) {
        event.preventDefault();

        let email = $('#email').val();
        let password = $('#password').val();

        $('#alertContainer').html('');

        if (email === '' || password === '') {
            $('#alertContainer').html(`
                <div class="alert alert-danger" role="alert">
                    Debe ingresar email y contraseña.
                </div>
            `);
        } else {
            $('#alertContainer').html(`
                <div class="alert alert-success" role="alert">
                    Inicio de sesión exitoso. Redirigiendo al menú principal...
                </div>
            `);

            setTimeout(function () {
                window.location.href = './menu.html';
            }, 1500);
        }
    });

});

$(document).ready(function () {

    $('#btnDepositar').click(function () {
        mostrarMensajeYRedirigir('Redirigiendo a Depositar...', 'deposit.html');
    });

    $('#btnEnviarDinero').click(function () {
        mostrarMensajeYRedirigir('Redirigiendo a Enviar Dinero...', 'sendmoney.html');
    });

    $('#btnUltimosMovimientos').click(function () {
        mostrarMensajeYRedirigir('Redirigiendo a Últimos Movimientos...', 'transactions.html');
    });

    function mostrarMensajeYRedirigir(mensaje, pagina) {
        $('#messageContainer').html(`
            <div class="alert alert-info text-center" role="alert">
                ${mensaje}
            </div>
        `);

        setTimeout(function () {
            window.location.href = pagina;
        }, 1500);
    }

});

$(document).ready(function () {

    // Solo se ejecuta si existe el formulario de depósito
    if ($('#depositForm').length > 0) {

        // Obtener saldo desde Local Storage
        let saldoActual = localStorage.getItem('saldo');

        // Si no existe saldo guardado, se crea uno inicial
        if (saldoActual === null) {
            saldoActual = 250000;
            localStorage.setItem('saldo', saldoActual);
        }

        saldoActual = parseFloat(saldoActual);

        // Mostrar saldo actual en pantalla
        $('#saldoActual').text('$' + saldoActual.toLocaleString('es-CL'));

        $('#depositForm').submit(function (event) {
            event.preventDefault();

            let montoDeposito = parseFloat($('#montoDeposito').val());

            $('#alert-container').html('');
            $('#deposit-message').html('');

            if (isNaN(montoDeposito) || montoDeposito <= 0) {
                $('#alert-container').html(`
                    <div class="alert alert-danger text-center" role="alert">
                        Debe ingresar un monto válido para depositar.
                    </div>
                `);
            } else {
                saldoActual = saldoActual + montoDeposito;

                // Guardar nuevo saldo en Local Storage
                localStorage.setItem('saldo', saldoActual);

                // Actualizar saldo en pantalla
                $('#saldoActual').text('$' + saldoActual.toLocaleString('es-CL'));

                // Leyenda con monto depositado
                $('#deposit-message').html(`
                    <p class="text-center text-success">
                        Monto depositado: <strong>$${montoDeposito.toLocaleString('es-CL')}</strong>
                    </p>
                `);

                // Alerta Bootstrap de éxito
                $('#alert-container').html(`
                    <div class="alert alert-success text-center" role="alert">
                        Depósito realizado correctamente. Redirigiendo al menú principal...
                    </div>
                `);

                $('#depositForm')[0].reset();

                setTimeout(function () {
                    window.location.href = 'menu.html';
                }, 2000);
            }
        });
    }

});


$(document).ready(function () {

    // Crear saldo inicial si no existe en Local Storage
    if (localStorage.getItem('saldo') === null) {
        localStorage.setItem('saldo', 250000);
    }

    function obtenerSaldo() {
        return parseFloat(localStorage.getItem('saldo'));
    }

    function guardarSaldo(nuevoSaldo) {
        localStorage.setItem('saldo', nuevoSaldo);
    }

    function formatearMonto(monto) {
        return '$' + monto.toLocaleString('es-CL');
    }

    // LOGIN
    if ($('#loginForm').length > 0) {
        $('#loginForm').submit(function (event) {
            event.preventDefault();

            let email = $('#email').val();
            let password = $('#password').val();

            $('#alertContainer').html('');

            if (email === '' || password === '') {
                $('#alertContainer').html(`
                    <div class="alert alert-danger" role="alert">
                        Debe ingresar email y contraseña.
                    </div>
                `);
            } else {
                $('#alertContainer').html(`
                    <div class="alert alert-success" role="alert">
                        Inicio de sesión exitoso. Redirigiendo al menú principal...
                    </div>
                `);

                setTimeout(function () {
                    window.location.href = 'menu.html';
                }, 1500);
            }
        });
    }

    // MENÚ PRINCIPAL
    if ($('#saldoMenu').length > 0) {
        let saldo = obtenerSaldo();
        $('#saldoMenu').text(formatearMonto(saldo));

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
        $('#messageContainer').html(`
            <div class="alert alert-info text-center" role="alert">
                ${mensaje}
            </div>
        `);

        setTimeout(function () {
            window.location.href = pagina;
        }, 1500);
    }

    // DEPÓSITO
    if ($('#depositForm').length > 0) {
        let saldoActual = obtenerSaldo();

        $('#saldoActual').text(formatearMonto(saldoActual));

        $('#depositForm').submit(function (event) {
            event.preventDefault();

            let montoDeposito = parseFloat($('#montoDeposito').val());

            $('#alert-container').html('');
            $('#deposit-message').html('');

            if (isNaN(montoDeposito) || montoDeposito <= 0) {
                $('#alert-container').html(`
                    <div class="alert alert-danger text-center" role="alert">
                        Debe ingresar un monto válido para depositar.
                    </div>
                `);
            } else {
                saldoActual = saldoActual + montoDeposito;

                guardarSaldo(saldoActual);

                $('#saldoActual').text(formatearMonto(saldoActual));

                $('#deposit-message').html(`
                    <p class="text-center text-success">
                        Monto depositado: <strong>${formatearMonto(montoDeposito)}</strong>
                    </p>
                `);

                $('#alert-container').html(`
                    <div class="alert alert-success text-center" role="alert">
                        Depósito realizado correctamente. Redirigiendo al menú principal...
                    </div>
                `);

                $('#depositForm')[0].reset();

                setTimeout(function () {
                    window.location.href = 'menu.html';
                }, 2000);
            }
        });
    }

});


// ENVIAR DINERO
if ($('#searchForm').length > 0) {

    let selectedContact = null;

    // Contactos iniciales
    if (localStorage.getItem('contactos') === null) {
        let contactosIniciales = [
            { nombre: 'Camila Pérez', alias: 'camila.wallet', cbu: '1234567890' },
            { nombre: 'Juan Soto', alias: 'juan.soto', cbu: '9876543210' },
            { nombre: 'María López', alias: 'maria.lopez', cbu: '1122334455' }
        ];

        localStorage.setItem('contactos', JSON.stringify(contactosIniciales));
    }

    function obtenerContactos() {
        return JSON.parse(localStorage.getItem('contactos'));
    }

    function guardarContactos(contactos) {
        localStorage.setItem('contactos', JSON.stringify(contactos));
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

        contactos.forEach(function (contacto, index) {
            $('#contactList').append(`
                <li class="list-group-item contact-item" 
                    data-index="${index}" 
                    style="cursor: pointer;">
                    <strong>${contacto.nombre}</strong><br>
                    <small>Alias: ${contacto.alias}</small><br>
                    <small>CBU: ${contacto.cbu}</small>
                </li>
            `);
        });
    }

    // Mostrar contactos al cargar la página
    mostrarContactos(obtenerContactos());

    // Mostrar formulario para agregar contacto
    $('#btnShowContactForm').click(function () {
        $('#newContactFormContainer').slideDown();
    });

    // Ocultar formulario al cancelar
    $('#btnCancelContact').click(function () {
        $('#newContactFormContainer').slideUp();
        $('#newContactForm')[0].reset();
        $('#send-alert-container').html('');
    });

    // Validar y guardar nuevo contacto
    $('#newContactForm').submit(function (event) {
        event.preventDefault();

        let nombre = $('#contactName').val().trim();
        let alias = $('#contactAlias').val().trim();
        let cbu = $('#contactCbu').val().trim();

        $('#send-alert-container').html('');

        if (nombre === '' || alias === '' || cbu === '') {
            $('#send-alert-container').html(`
                <div class="alert alert-danger text-center" role="alert">
                    Todos los campos son obligatorios.
                </div>
            `);
            return;
        }

        if (!/^[0-9]{10,22}$/.test(cbu)) {
            $('#send-alert-container').html(`
                <div class="alert alert-danger text-center" role="alert">
                    El CBU debe contener solo números y tener entre 10 y 22 dígitos.
                </div>
            `);
            return;
        }

        let contactos = obtenerContactos();

        contactos.push({
            nombre: nombre,
            alias: alias,
            cbu: cbu
        });

        guardarContactos(contactos);
        mostrarContactos(contactos);

        $('#send-alert-container').html(`
            <div class="alert alert-success text-center" role="alert">
                Contacto agregado correctamente.
            </div>
        `);

        $('#newContactForm')[0].reset();
        $('#newContactFormContainer').slideUp();
    });

    // Buscar contacto por nombre o alias
    $('#searchForm').submit(function (event) {
        event.preventDefault();

        let textoBusqueda = $('#searchContact').val().trim().toLowerCase();
        let contactos = obtenerContactos();

        let contactosFiltrados = contactos.filter(function (contacto) {
            return contacto.nombre.toLowerCase().includes(textoBusqueda) ||
                   contacto.alias.toLowerCase().includes(textoBusqueda);
        });

        mostrarContactos(contactosFiltrados);
    });

    // Seleccionar contacto
    $(document).on('click', '.contact-item', function () {
        let index = $(this).data('index');
        let contactos = obtenerContactos();

        selectedContact = contactos[index];

        $('.contact-item').removeClass('active');
        $(this).addClass('active');

        $('#selectedContactText').text(
            'Contacto seleccionado: ' + selectedContact.nombre + ' (' + selectedContact.alias + ')'
        );

        $('#sendMoneyContainer').slideDown();
        $('#confirmationMessage').html('');
    });

    // Enviar dinero
    $('#btnSendMoney').click(function () {
        let monto = parseFloat($('#amountToSend').val());

        $('#send-alert-container').html('');
        $('#confirmationMessage').html('');

        if (selectedContact === null) {
            $('#send-alert-container').html(`
                <div class="alert alert-danger text-center" role="alert">
                    Debe seleccionar un contacto.
                </div>
            `);
            return;
        }

        if (isNaN(monto) || monto <= 0) {
            $('#send-alert-container').html(`
                <div class="alert alert-danger text-center" role="alert">
                    Debe ingresar un monto válido.
                </div>
            `);
            return;
        }

        $('#confirmationMessage').html(`
            <div class="alert alert-success text-center" role="alert">
                El envío de $${monto.toLocaleString('es-CL')} a ${selectedContact.nombre} se realizó con éxito.
            </div>
        `);

        $('#amountToSend').val('');
        $('#sendMoneyContainer').slideUp();
        $('.contact-item').removeClass('active');
        selectedContact = null;
    });
}

$(document).ready(function () {

// ÚLTIMOS MOVIMIENTOS
if ($('#transactionsList').length > 0) {

    // Lista ficticia de transacciones
    // Esta lista después se puede reemplazar por transacciones reales
    let listaTransacciones = [
        {
            tipo: 'compra',
            descripcion: 'Compra en supermercado',
            monto: 25990,
            fecha: '2026-06-20'
        },
        {
            tipo: 'deposito',
            descripcion: 'Depósito realizado',
            monto: 50000,
            fecha: '2026-06-21'
        },
        {
            tipo: 'transferencia_recibida',
            descripcion: 'Transferencia recibida de Camila',
            monto: 30000,
            fecha: '2026-06-22'
        },
        {
            tipo: 'compra',
            descripcion: 'Compra online',
            monto: 12990,
            fecha: '2026-06-23'
        },
        {
            tipo: 'deposito',
            descripcion: 'Depósito en cuenta',
            monto: 100000,
            fecha: '2026-06-24'
        }
    ];

    // Mostrar todos los movimientos al cargar la página
    mostrarUltimosMovimientos('todos');

    // Filtrar movimientos al cambiar el select
    $('#filterType').change(function () {
        let filtro = $(this).val();
        mostrarUltimosMovimientos(filtro);
    });

    function mostrarUltimosMovimientos(filtro) {
        $('#transactionsList').html('');

        let transaccionesFiltradas = listaTransacciones;

        if (filtro !== 'todos') {
            transaccionesFiltradas = listaTransacciones.filter(function (transaccion) {
                return transaccion.tipo === filtro;
            });
        }

        if (transaccionesFiltradas.length === 0) {
            $('#transactionsList').html(`
                <li class="list-group-item text-center text-muted">
                    No existen movimientos para el tipo seleccionado.
                </li>
            `);
            return;
        }

        transaccionesFiltradas.forEach(function (transaccion) {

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
                            ${signo}$${transaccion.monto.toLocaleString('es-CL')}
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
        } else {
            return 'Movimiento';
        }
    }

    function obtenerClaseMonto(tipo) {
        if (tipo === 'compra') {
            return 'text-danger';
        } else {
            return 'text-success';
        }
    }

    function obtenerSignoMonto(tipo) {
        if (tipo === 'compra') {
            return '-';
        } else {
            return '+';
        }
    }
}