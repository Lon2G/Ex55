function giaiPT() {
    let a = parseFloat(document.getElementById('a').value);
    let b = parseFloat(document.getElementById('b').value);
    let c = parseFloat(document.getElementById('c').value);

    let result = document.getElementById('result');

    if (isNaN(a) || isNaN(b) || isNaN(c)) {
        result.value = "Vui lòng nhập đầy đủ và đúng hệ số!";
        return;
    }

    if (a === 0) {
        if (b === 0) {
            result.value = (c === 0) ? "Vô số nghiệm" : "Vô nghiệm";
        } else {
            let x = -c / b;
            result.value = "Phương trình bậc nhất, nghiệm x = " + x;
        }
        return;
    }

    let delta = b * b - 4 * a * c;

    if (delta < 0) {
        result.value = "Phương trình vô nghiệm";
    } else if (delta === 0) {
        let x = -b / (2 * a);
        result.value = "Nghiệm kép x1 = x2 = " + x;
    } else {
        let x1 = (-b + Math.sqrt(delta)) / (2 * a);
        let x2 = (-b - Math.sqrt(delta)) / (2 * a);
        result.value = "x1 = " + x1 + ", x2 = " + x2;
    }
}

function tiepTuc() {
    document.getElementById('a').value = "";
    document.getElementById('b').value = "";
    document.getElementById('c').value = "";
    document.getElementById('result').value = "";
}
