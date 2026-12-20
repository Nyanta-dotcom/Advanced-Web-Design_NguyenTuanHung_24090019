var id = 0;

function add() {
    var frm = document.getElementById('frm');
    var pname = frm.pname.value;
    var qty = frm.qty.value;
    var price = frm.pri.value;

    if (pname == "" || qty == "" || price == "") {
        alert("Please enter all fields");
        return;
    }

    id++;
    var sub = qty * price;

    var row = "<tr>";
    row += "<td>" + id + "</td>";
    row += "<td>" + pname + "</td>";
    row += "<td>" + qty + "</td>";
    row += "<td>" + price + "</td>";
    row += "<td>" + sub + "</td>";
    row += "</tr>";
    document.getElementById('tbody').innerHTML += row;

    var total = document.getElementById('total').innerHTML;
    total = parseInt(total) + parseInt(sub);
    document.getElementById('total').innerHTML = total;

    frm.reset();
}
