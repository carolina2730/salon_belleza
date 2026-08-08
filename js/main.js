function mostrar(){
nom= document.getElementById("nom").value
td= document.getElementById("td").value
ide= document.getElementById("ide").value
tel= document.getElementById("tel").value
fecha= document.getElementById("fecha").value
hora= document.getElementById("hora").value
tpservicio= document.getElementById("tpservicio").value
accesorios= document.getElementById("accesorios").value
tpaccesorios= document.getElementById("tpaccesorios").value
vacces= document.getElementById("vacces").value
ps= document.getElementById("ps").value
nfact= document.getElementById("nfact").value
rs= document.getElementById("rs").value

subtotal= (ps * 1) + (vacces * 1)
vtotal= subtotal

alert("\n**************************************" +
"\n razón social: " + rs +
"\n numero de factura: " + nfact +
"\n**************************************" +
"******datos del cliente*****************" +
"*****************************************" +
"\n cliente:" + nom +
"\n tipo identificacion: " + td +
"\n identificacion: " + ide +
"\n telefono: " + tel +

"\n**************************************" +
"******datos del servicio*****************" +
"*****************************************" +
"\n fecha: " + fecha +
"\n hora: " + hora +
"\n tipo de servicio: " + tpservicio +
"\n accesorios: " + accesorios +
"\n tipo de accesorios: " + tpaccesorios +
"\n valor accesorios: " + vacces +
"\n precio servicio: " + ps +
"\n subtotal: " + subtotal +
"\n valor total a pagar: " + vtotal
)
}