function myAlert() {
	const textarea = document.getElementById("text");
	textarea.style.fontSize = "24pt";
}

function fancyShmancy() {
	const textarea = document.getElementById("text");
	textarea.style.fontWeight = "bold";
	textarea.style.color = "blue";
	textarea.style.textDecoration = "underline";
	document.getElementById("boring").checked = false;
	//alert("fancy");
}

function boringBetty() {
	const textarea = document.getElementById("text");
	textarea.style.fontWeight = "normal";
	textarea.style.color = "black";
	textarea.style.textDecoration = "none";
	document.getElementById("fancy").checked = false;
	//alert("betty");
}

function moo() {
	const textarea = document.getElementById('text');
	textarea.value = textarea.value.toUpperCase();
	var parts = textarea.value.split('.');
	var result = [];
	for (var i = 0; i < parts.length; i++) {
		if (parts[i] !== '') {
			result.push(parts[i] + '-Moo');
		} else {
			result.push(parts[i]);
		}
	}
	textarea.value = result.join('.');
}
