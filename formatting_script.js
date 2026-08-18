function onResult(results, output) {
    if (!results || results.length === 0) {
        return;
    }

    function getX(res) {
        if (!res) return 0;
        if (typeof res.x === 'number') return res.x;
        if (res.center && typeof res.center.x === 'number') return res.center.x;
        if (res.position && typeof res.position.x === 'number') return res.position.x;
        if (res.rect && typeof res.rect.x === 'number') return res.rect.x;
        if (typeof res.topX === 'number') return res.topX;
        return 0;
    }

    function getText(res) {
        if (!res) return "";
        if (typeof res.text === 'string') return res.text;
        if (typeof res.string === 'string') return res.string;
        if (typeof res.value === 'string') return res.value;
        if (typeof res.getText === 'function') return res.getText();
        return String(res);
    }

    var code1 = null;
    var code2 = null;

    for (var i = 0; i < results.length; i++) {
        var res = results[i];
        var x = getX(res);
        var txt = getText(res);

        if (x > 500) {
            if (!code2) code2 = txt;
        } else {
            if (!code1) code1 = txt;
        }
    }

    var outStr = "";

    if (code1 !== null && code2 !== null) {
        outStr = code1 + ";" + code2;
    } else if (code1 !== null) {
        outStr = code1;
    } else if (code2 !== null) {
        outStr = "0000000000;" + code2;
    }

    if (outStr.length > 0 && output) {
        if (typeof output.write === 'function') {
            output.write(outStr);
        } else if (typeof output.append === 'function') {
            output.append(outStr);
        } else if (typeof output.writeString === 'function') {
            output.writeString(outStr);
        }
    }

    return outStr;
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { onResult: onResult };
}
