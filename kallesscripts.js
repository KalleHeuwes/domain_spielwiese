function zeroPad(num, places){
	return String(num).padStart(places, '0');
}

function replaceAll(){
	replaceHeatings();								    	//Heizungen auf der Heizungsseite
	replaceCalendars('ersetzeKalender1', 4, 1, 9,10, 20);	//Kalender  auf der Übersichtsseite
	replaceCalendars('ersetzeKalender2', 1, 2,12, 9, 30);	//Kalender  auf der Kalenderseite
}

function replaceCalendars(lID, lRow, lCol, lHeight, lWidth, lCount){
	console.log("Ersetze Kalender ..." + zeroPad(lCount,3));
	
	const root = document.getElementById(lID);
	var varhtml='<ftui-grid-tile row="' + lRow + '" col="' + lCol + '" height="' + lHeight + '" width="' + lWidth + '" shape="round">';
	
	for (let i = 1; i <= lCount; i++) {
		varhtml += 
			'<ftui-row align-items="left">' + 
			'	<ftui-icon  [name]="myView:t_' + (zeroPad(i, 3)) + '_source" height="15px"></ftui-icon>' + 
			'	<ftui-label [text]="myView:t_' + (zeroPad(i, 3)) + '_bdate" size="4"></ftui-label>' + 
			'	<ftui-label [text]="myView:t_' + (zeroPad(i, 3)) + '_btime | replace(\'00:00\', \'_____\')" size="2" color="red"></ftui-label>' + 
			'	<ftui-label [text]="myView:t_' + (zeroPad(i, 3)) + '_summary" size="4"></ftui-label>' + 
			'</ftui-row>';
	}
	varhtml += '</ftui-grid-tile>';

	root.innerHTML = (varhtml);
}

function replaceHeatings(){
	console.log("Ersetze Heizungen ...");
	
	const root = document.getElementById('ersetzeHeizung');
	var varhtml='';
	varhtml   += '<ftui-grid-tile row="4" col="2" height="3" width="2"><div class="size-10">OG</div></ftui-grid-tile>';
	varhtml	  += getHeating(4,  5, 'MAX_OG_Oscar'				, 16, 25, 'Oscar');
	varhtml	  += getHeating(4,  7, 'MAX_OG_Enno'				, 16, 25, 'Enno');
	varhtml	  += getHeating(4,  9, 'MAX_OG_Willi'				, 16, 25, 'Willi');
	varhtml	  += getHeating(4, 13, 'MAX_DG_Elternschlafzimmer'	, 15, 25, 'Dachgeschoss');
	varhtml   += '<ftui-grid-tile row="7" col="2" height="3" width="2"><div class="size-10">EG</div></ftui-grid-tile>';
	varhtml   += getHeating(7,  5, 'MAX_EG_Kueche'				, 16, 25, 'Kueche');
	varhtml   += getHeating(7,  7, 'MAX_EG_Bad'					, 15, 22, 'Bad');
	varhtml   += getHeating(7,  9, 'MAX_EG_WoZi_Li'				, 16, 25, 'Wohnzimmer L');
	varhtml   += getHeating(7, 11, 'MAX_EG_WoZi_Re'				, 16, 25, 'Wohnzimmer R');
	varhtml   += getHeating(7, 13, 'MAX_UG_Keller'				, 11, 22, 'Keller');

	root.innerHTML = (varhtml);
	
}

function getHeating(lRow, lCol, lHeatingID, lMin, lMax, lLabel){
	var varhtml = 
		'<ftui-grid-tile row="' + lRow + '" col="' + lCol + '" height="3" width="2" shape="round">' + 
			'<ftui-label size="3">' + lLabel + '</ftui-label>' + 
			'<ftui-row>Ventilpos.<ftui-label [text]="' + lHeatingID + ':valveposition | toInt()" unit="%" size="1"></ftui-label>	</ftui-row>' + 
			'<ftui-row>Akt. Temp.<ftui-label [text]="' + lHeatingID + ':temperature   | toInt()" unit="°C" decimals="1" size="1"></ftui-label></ftui-row>' + 
			'<ftui-knob [(value)]="' + lHeatingID + ':desiredTemperature"' + 
			'		    [color]  ="' + lHeatingID + ':desiredTemperature| step(\'0: primary, 18: ok, 20: yellow, 22: orange, 25: danger\')"' + 
			'		   width="130" offset-y="10"' + 
			'		   type="handle" min="' + lMin + '" max="' + lMax + '" step="0.5" decimals="1" unit="°C" has-value-text></ftui-knob>' + 
		'</ftui-grid-tile>';
	return varhtml;
}

function replaceCalendarsAlt(){
	console.log("Ersetze Kalender ..." + zeroPad(1,3));
	
	const root = document.getElementById('ersetzeKalender');
	var varhtml='';
	
	for (let i = 1; i < 11; i++) {
		varhtml += 
		'<ftui-grid-tile row="' + i + '" col="2" height="1" width="5" shape="round">' + 
			'<ftui-row>' + 
			'	<ftui-icon  [name]="myView:t_' + (zeroPad(i, 3)) + '_source"></ftui-icon>' + 
			'	<ftui-label [text]="myView:t_' + (zeroPad(i, 3)) + '_bdate" size="1"></ftui-label>' + 
			'	<ftui-label [text]="myView:t_' + (zeroPad(i, 3)) + '_btime" size="1"></ftui-label>' + 
			'	<ftui-label [text]="myView:t_' + (zeroPad(i, 3)) + '_summary"></ftui-label>' + 
			'</ftui-row>' + 
		'</ftui-grid-tile>';
	}

	root.innerHTML = (varhtml);
}

function fillTemplates() {
	console.log("Fuelle Templates ...");

	const fragment = document.getElementById('heizung-template');
	const heizungen = [
	  { name1: 'Oscar', author: 'F. Scott Fitzgerald' },
	  { name1: 'Enno', author: 'F. Scott Fitzgerald' }
	];

	heizungen.forEach(heizung => {
	  // Create an instance of the template content
	  const instance = document.importNode(fragment.content, true);
	  // Add relevant content to the template
	  instance.querySelector('#lblHeizung').innerHTML = heizung.name1;
	  // Append the instance ot the DOM
	  document.getElementById('ersetzeHeizungOscar').appendChild(instance);
	  console.log("Heizung " + heizung.name1 + " angelegt");
	});
}
/*	UMSETZUNG IN HTML
<body onload="fillTemplates()">
<template id="heizung-template">
        	<ftui-label id="lblHeizung" size="3">PLATZHALTER</ftui-label>
		<ftui-row>Ventilpos.<ftui-label [text]="MAX_OG_Oscar:valveposition | toInt()" unit="%" size="1"></ftui-label>	</ftui-row>
		<ftui-row>Akt. Temp.<ftui-label [text]="MAX_OG_Oscar:temperature   | toInt()" unit="°C" decimals="1" size="1"></ftui-label></ftui-row>
        	<ftui-knob [(value)]="MAX_OG_Oscar:desiredTemperature"
                   [color]  ="MAX_OG_Oscar:desiredTemperature| step('0: primary, 18: ok, 20: yellow, 22: orange, 25: danger')"
                   width="130" offset-y="10"
                   type="handle" min="16" max="25" step="0.5" decimals="1" unit="°C" has-value-text>
		</ftui-knob>
</template>
*/
