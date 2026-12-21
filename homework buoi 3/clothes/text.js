var id = 0;

function add() {
    var frm = document.getElementById('frm');
    var pname = frm.pname.value.trim();
    var qty = frm.qty.value.trim();
    var price = frm.pri.value.trim();

    if (pname === "" || qty === "" || price === "") {
        alert("Please enter all fields");
        return;
    }

    var sub = qty * price;
    if (isNaN(sub)) {
        alert("Quantity and Price must be numbers");
        return;
    }

    id++;

    var row = "<tr>";
    row += "<td>" + id + "</td>";
    row += "<td>" + pname + "</td>";
    row += "<td>" + qty + "</td>";
    row += "<td>" + price + "</td>";
    row += "<td>" + sub + "</td>";
    row += "</tr>";

    var total = document.getElementById('total').innerHTML;
    total = parseInt(total) + parseInt(sub);

    var row_total = "<tr>";
    row_total += "<td>Total</td>";
    row_total += "<td></td>";
    row_total += "<td></td>";
    row_total += "<td></td>";
    row_total += "<td id='total'>" + total + "</td>";
    row_total += "</tr>";

    document.getElementById('thead').innerHTML += row;
    document.getElementById('tbody').innerHTML = row_total;
}

function cancel() {
    document.getElementById('frm').reset();
}
