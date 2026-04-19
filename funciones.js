let lisinv = [];
lisinv.push(new inventario(11111, "Toyota", "Corolla", 2022, "Bencina", 15500000, "Automático", "Blanco", 25000, "Usado"));
lisinv.push(new inventario(22222, "Suzuki", "Baleno", 2023, "Bencina", 12500000, "Mecánico", "Gris",  0, "Nuevo"));
lisinv.push(new inventario(33333, "Citroen", "Elysee", 2020, "Diésel", 10800000, "Mecánico", "Negro", 45000, "Usado"));
lisinv.push(new inventario(44444, "Chevrolet", "Sail", 2024, "Bencina", 9900000, "Mecánico", "Rojo", 0, "Nuevo"));
lisinv.push(new inventario(55555, "Hyundai", "Elantra", 2022, "Híbrido", 17800000, "Automático", "Azul", 20000, "Usado"));
lisinv.push(new inventario(66666, "Skoda", "Fabia", 2023, "Bencina", 13200000, "Mecánico", "Blanco", 0, "Nuevo"));
lisinv.push(new inventario(77777, "BYD", "Dolphin", 2024, "Eléctrico", 18900000, "Automático", "Gris", 0, "Nuevo"));
lisinv.push(new inventario(88888, "Tesla", "Model 3", 2023, "Eléctrico", 32500000, "Automático", "Negro", 5000, "Usado"));
lisinv.push(new inventario(99999, "Chevrolet", "Onix", 2024, "Bencina", 12800000, "Mecánico", "Blanco", 0, "Nuevo" ));
lisinv.push(new inventario(10101, "Changan", "Alsvin Plus", 2023, "Bencina", 11500000, "Automático", "Gris", 8000, "Usado"));



const consultarinventario = () => {
    let c = document.getElementById("txtcod").value;

    if(c.trim().length === 0){
        alert("Digite un código para consultar!!");
    }else{
        sw = 0;

        for(let i=0; i<lisinv.length; i++){
            let inv = lisinv[i];

            if(Number(c) === inv.codigo){
                sw = 1;

                document.getElementById("txtmar").value = inv.marca;
                document.getElementById("txtmod").value = inv.modelo;
                document.getElementById("txtaño").value = inv.año;
                document.getElementById("cbocom").value = inv.tipo;
                document.getElementById("txtpre").value = inv.precio;
                document.getElementById("cbotra").value = inv.transmision;

                if(inv.color === "Rojo"){
                    document.getElementById("opcolr").checked = true;
                }else if(inv.color === "Amarillo"){
                    document.getElementById("opcola").checked = true;
                }else if(inv.color === "Negro"){
                    document.getElementById("opcoln").checked = true;
                }else if(inv.color === "Blanco"){
                    document.getElementById("opcolb").checked = true;
                }

                document.getElementById("txtkm").value = inv.kilometraje;
                document.getElementById("cboest").value = inv.estado;

                break;
            }
        }

        let msg = "";

        if(sw === 0){
            msg = `
            <div class="mt-3 alert alert-success alert-dismissible fade show" role="alert">
            <strong>Vehículo (${c}) No Encontrado!</strong> Puede Registrar!.
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
            </div>
            `;

            document.getElementById("txtmar").value = "";
            document.getElementById("txtmod").value = "";
            document.getElementById("txtaño").value = "";
            document.getElementById("cbocom").value = "";
            document.getElementById("txtpre").value = "";
            document.getElementById("cbotra").value = "";
            document.getElementById("opcolr").checked = true;
            document.getElementById("txtkm").value = "";
            document.getElementById("cboest").value = "";

        }else if(sw === 1){
            msg = `
            <div class="mt-3 alert alert-success alert-dismissible fade show" role="alert">
            <strong>Vehículo (${c}) Encontrado!</strong> Puede Modificar o Eliminar!.
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
            </div>
            `;
        }

        document.getElementById("mensajes").innerHTML = msg;
    }
}//Cierra la funcion consultarinventario






const registrarinventario = () => {
    let c = document.getElementById("txtcod").value;
    let m = document.getElementById("txtmar").value;
    let mo = document.getElementById("txtmod").value;
    let a = document.getElementById("txtaño").value;
    let tip = document.getElementById("cbocom").value;
    let p = document.getElementById("txtpre").value;   
    let t = document.getElementById("cbotra").value;

    let co = "";
    if(document.getElementById("opcolr").checked){
        co = "Rojo";
    }else if(document.getElementById("opcola").checked){
        co = "Amarillo";
    }else if(document.getElementById("opcoln").checked){
        co = "Negro";
    }else if(document.getElementById("opcolb").checked){
        co = "Blanco";
    }

    let k = document.getElementById("txtkm").value;    
    let e = document.getElementById("cboest").value;

    let errores = "";

    // Código
    if(c.trim().length === 0){
        errores += "El código no debe quedar en blanco.\n";
    }else if(Number(c) < 1 || Number(c) > 9999999){
        errores += "El código debe tener un número entre 1 y 9999999.\n";
    }else{
        for(let i=0; i<lisinv.length; i++){
            if(Number(c) === lisinv[i].codigo){
                errores += "El código ("+c+") ya existe.\n";
                break;
            }
        }
    }

    // Marca
    if(m.trim().length === 0){
        errores += "El nombre de la Marca no debe quedar en blanco.\n";
    }else if(m.trim().length > 50){
        errores += "El nombre de la Marca no debe superar los 50 caracteres.\n";
    }

    // Modelo
    if(mo.trim().length === 0){
        errores += "El nombre del modelo no debe quedar en blanco.\n";
    }else if(mo.trim().length > 50){
        errores += "El nombre del modelo no debe superar los 50 caracteres.\n";
    }

    // Año
    if(a.trim().length === 0){
        errores += "El año no debe quedar en blanco.\n";
    }else if(a.trim().length > 4){
        errores += "El año no debe superar los 4 caracteres.\n";
    }

    // Combustible
    if(tip.trim().length === 0){
        errores += "Seleccione un tipo de combustible.\n";
    }

    // Precio
    if(p.trim().length === 0){
        errores += "El Precio no debe quedar en blanco.\n";
    }else if(Number(p) < 1 || Number(p) > 100000000){
        errores += "El Precio debe estar entre $1 y $100.000.000.\n";
    }

    // Transmisión
    if(t.trim().length === 0){
        errores += "Seleccione un tipo de transmisión.\n";
    }

    // Kilometraje
    if(k.trim().length === 0){
        errores += "El kilometraje del vehículo no debe quedar en blanco.\n";
    }else if(Number(k) > 300000){
        errores += "El Kilometraje no puede superar los 300.000 km.\n";
    }

    // Estado
    if(e.trim().length === 0){
        errores += "Seleccione el estado del vehículo.\n";
    }

    // Resultado validación
    if(errores !== ""){
        alert(errores);
        return;
    }

    // Guardar (conversión final a número)
    let inv = new inventario(
        Number(c),
        m,
        mo,
        a,
        tip,
        Number(p),
        t,
        co,
        Number(k),
        e
    );

    lisinv.push(inv);

    let msg = `
        <div class="mt-3 alert alert-success alert-dismissible fade show" role="alert">
            <strong>Registro exitoso</strong> los datos se almacenaron correctamente.
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>
    `;
    document.getElementById("mensajes").innerHTML = msg;

    
    mostrarinventario();

    // Limpiar formulario
    document.getElementById("txtcod").value = "";
    document.getElementById("txtmar").value = "";
    document.getElementById("txtmod").value = "";
    document.getElementById("txtaño").value = "";
    document.getElementById("cbocom").value = "";
    document.getElementById("txtpre").value = "";
    document.getElementById("cbotra").value = "";
    document.getElementById("opcolr").checked = true;
    document.getElementById("txtkm").value = "";
    document.getElementById("cboest").value = "";


} //Cierra la funcion mostrarinventario






const mostrarinventario = () => {
    let filas = "";
    for(let i=0; i<lisinv.length; i++){
        let inv = lisinv[i];
        filas += `
                <tr class= 'text-center'>
                    <td>${inv.codigo}</td>
                    <td>${inv.marca}</td>
                    <td>${inv.modelo}</td>
                    <td>${inv.año}</td>
                    <td>${inv.tipoDeCombustible}</td>
                    <td>${inv.precio}</td>
                    <td>${inv.transmision}</td>
                    <td>${inv.color}</td>
                    <td>${inv.kilometraje}</td>
                    <td>${inv.estadoDelVehiculo}</td>
                </tr>
                `;
    }
    document.getElementById("tabladedatos").innerHTML = filas;
} //Cierra la funcion mostrarinventario








const modificarinventario = () => {
    let c = document.getElementById("txtcod").value;
    let m = document.getElementById("txtmar").value;
    let mo = document.getElementById("txtmod").value;
    let a = document.getElementById("txtaño").value;
    let tip = document.getElementById("cbocom").value;
    let p = document.getElementById("txtpre").value;
    let t = document.getElementById("cbotra").value;

    let co = "";
    if(document.getElementById("opcolr").checked === true){
        co = "Rojo";
    }else if(document.getElementById("opcola").checked === true){
        co = "Amarillo";
    }else if(document.getElementById("opcoln").checked === true){
        co = "Negro";
    }else if(document.getElementById("opcolb").checked === true){
        co = "Blanco";
    }

    let k = document.getElementById("txtkm").value;
    let e = document.getElementById("cboest").value;

    let errores = "";

    // Código
    if(c.trim().length === 0){
        errores += "El código no debe quedar en blanco.\n";
    }else if(Number(c)<1 || Number(c)>9999999){
        errores += "El código debe tener un número entre 1 y 9999999.\n";
    }

    // Marca
    if(m.trim().length === 0){
        errores += "La marca no debe quedar en blanco.\n";
    }

    // Modelo
    if(mo.trim().length === 0){
        errores += "El modelo no debe quedar en blanco.\n";
    }

    // Año
    if(a.trim().length === 0){
        errores += "El año no debe quedar en blanco.\n";
    }

    // Combustible
    if(tip.trim().length === 0){
        errores += "Seleccione un tipo de combustible.\n";
    }

    // Precio
    if(p.trim().length === 0){
        errores += "El precio no debe quedar en blanco.\n";
    }else if(Number(p)<1 || Number(p)>100000000){
        errores += "El precio debe estar entre $1 y $100.000.000.\n";
    }

    // Transmisión
    if(t.trim().length === 0){
        errores += "Seleccione una transmisión.\n";
    }

    // Kilometraje
    if(k.trim().length === 0){
        errores += "El kilometraje no debe quedar en blanco.\n";
    }else if(Number(k) > 300000){
        errores += "El kilometraje no puede superar los 300.000 km.\n";
    }

    // Estado
    if(e.trim().length === 0){
        errores += "Seleccione el estado del vehículo.\n";
    }

    if(errores !== ""){
        alert(errores);
    }else{
        let sw = 0;

        for(let i=0; i<lisinv.length; i++){
            let inv = lisinv[i];

            if(Number(c) === inv.codigo){

                let x = confirm("¿Está seguro(a) de modificar el vehículo ("+c+")?");

                if(x === true){
                    sw = 1;

                    lisinv[i].marca = m;
                    lisinv[i].modelo = mo;
                    lisinv[i].año = a;
                    lisinv[i].tipo = tip;
                    lisinv[i].precio = Number(p);
                    lisinv[i].transmision = t;
                    lisinv[i].color = co;
                    lisinv[i].kilometraje = Number(k);
                    lisinv[i].estado = e;

                    mostrarinventario();
                    break;

                }else{
                    sw = 2;
                    break;
                }
            }
        }

        let msg = "";

        if(sw === 0){
            msg = `
            <div class="mt-3 alert alert-warning alert-dismissible fade show" role="alert">
            <strong>Vehículo (${c}) No Encontrado!</strong> Imposible modificar.
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
            </div>
            `;
        }else if(sw === 1){
            msg = `
            <div class="mt-3 alert alert-success alert-dismissible fade show" role="alert">
            <strong>Vehículo (${c}) Modificado!</strong> Datos actualizados correctamente.
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
            </div>
            `;

            mostrarinventario();

            document.getElementById("txtcod").value = "";
            document.getElementById("txtmar").value = "";
            document.getElementById("txtmod").value = "";
            document.getElementById("txtaño").value = "";
            document.getElementById("cbocom").value = "";
            document.getElementById("txtpre").value = "";
            document.getElementById("cbotra").value = "";
            document.getElementById("opcolr").checked = true;
            document.getElementById("txtkm").value = "";
            document.getElementById("cboest").value = "";

        }else if(sw === 2){
            msg = "";
        }

        document.getElementById("mensajes").innerHTML = msg;
    }
} //Cierra la funcion modificarinventario





const eliminarinventario = () => {
    let c = document.getElementById("txtcod").value;

    if(c.trim().length === 0){
        alert("Digite un código para eliminar!!");
    }else{
        sw = 0;

        for(let i=0; i<lisinv.length; i++){
            let inv = lisinv[i];

            if(Number(c) === inv.codigo){
                let x = confirm("¿Está seguro(a) de querer eliminar el vehículo ("+c+")?");
                
                if(x === true){
                    sw = 1;
                    lisinv.splice(i, 1);
                    mostrarinventario();
                    break;
                }else{
                    sw = 2;
                    break;
                }
            }
        }

        let msg = "";

        if(sw === 0){
            msg = `
            <div class="mt-3 alert alert-warning alert-dismissible fade show" role="alert">
            <strong>Vehículo (${c}) No Encontrado!</strong> Imposible eliminar.
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
            </div>
            `;

            document.getElementById("txtcod").value = "";
            document.getElementById("txtmar").value = "";
            document.getElementById("txtmod").value = "";
            document.getElementById("txtaño").value = "";
            document.getElementById("cbocom").value = "";
            document.getElementById("txtpre").value = "";
            document.getElementById("cbotra").value = "";
            document.getElementById("opcolr").checked = true;
            document.getElementById("txtkm").value = "";
            document.getElementById("cboest").value = "";

        }else if(sw === 1){
            msg = `
            <div class="mt-3 alert alert-success alert-dismissible fade show" role="alert">
            <strong>Acción Ejecutada!</strong> Vehículo (${c}) eliminado correctamente.
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
            </div>
            `;

            document.getElementById("txtcod").value = "";
            document.getElementById("txtmar").value = "";
            document.getElementById("txtmod").value = "";
            document.getElementById("txtaño").value = "";
            document.getElementById("cbocom").value = "";
            document.getElementById("txtpre").value = "";
            document.getElementById("cbotra").value = "";
            document.getElementById("opcolr").checked = true;
            document.getElementById("txtkm").value = "";
            document.getElementById("cboest").value = "";

        }else if(sw === 2){
            msg = "";
        }

        document.getElementById("mensajes").innerHTML = msg;
    }
}//Cierra la funcion eliminarinventario