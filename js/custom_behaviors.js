$(document).ready(function() {
					
	// VARIABLES
	var defaultLang=11;

	newsMail = ""
	
	// EVENT HANDLERS
	$(".langSwitcher").on("click", function(event){
		event.preventDefault()

		if (defaultLang==11){
			defaultLang=22;
			SpanishSwitch();
			$(".indicator").css("left", "56px");
		} else{
			defaultLang=11;
			EnglishSwitch();
			$(".indicator").css("left", "-6px");
		}

	})

	$(".bye").on("click", function(event){
		event.preventDefault()

		$(".thx").fadeOut(250);

	})

	$("#newsletter").on("submit", function(event){
		event.preventDefault()

		newsMail = $("#email").val()

		if (validateEmail(newsMail)==true){
			$(".correct").fadeIn(750);
		} else {
			$(".false").fadeIn(750);
		}

	})
	
	// FUNCTIONS
	function SpanishSwitch(){
		document.getElementById("masterLang").innerHTML="ESP";

		$(".changeText").fadeOut(250, function(){
			document.getElementById("infoButton").innerHTML="Señales y Peligros";
			document.getElementById("safeButton").innerHTML="Seguridad";
			document.getElementById("firstSub").innerHTML="Mantenerse a Salvo de";
			document.getElementById("firstMain").innerHTML="La Mortal Influenza Aviar";
			document.getElementById("secSub").innerHTML="Influenza Aviar:";
			document.getElementById("secMain").innerHTML="¿Qué Es y Por Qué Es Peligroso?";
			document.getElementById("firstPara").innerHTML="La influenza aviar es una enfermedad transmitida principalmente por las aves. Recientemente, los ganados también ha comenzado a propagar la influenza aviar. En la mayoría de los casos, esta influenza es del virus H5N1 o H7N9.  Aunque no es probable que se convierta en una pandemia, ha estado mutando de maneras que podrían convertirse en un problema.";
			document.getElementById("secPara").innerHTML="La influenza aviar todavía no se puede contagiar entre las personas. Sin embargo, los animales pueden enfermar a las personas y causar enfermedades graves y la muerte. Debido a la forma en que se propaga, las personas que trabajan estrechamente con animales son las que corren mayor riesgo de enfermarse. Los agricultores son los más propensos a enfermarse, pero también los que no tienen cuidado con los animales.";
			
			document.getElementById("thirdSub").innerHTML="Señales y Peligros:";
			document.getElementById("thirdMain").innerHTML="¿Cómo lo Consigues y Sabes Que lo Tienes?";
			document.getElementById("thirdPara").innerHTML="La propagación de la influenza aviar puede ser una gran preocupación, ya que se propaga extremadamente rápidamente entre las aves. Sin embargo, no es contagioso entre las personas y es bastante difícil de atrapar de los animales. Matar animales enfermos es generalmente lo mejor para detener la propagación de la influenza aviar.";
			document.getElementById("fourthPara").innerHTML="Las personas contraen la influenza aviar principalmente por contacto con animales o sus fluidos corporales o excreciones. Esto puede incluir leche, huevos crudos, heces, saliva, o gotitas de su aliento. También puede ser propagado por animales vivos y muertos. El contacto con cualquiera de los dos debe hacerse con cuidado. Comer productos animales sin cocer o beber leche cruda también puede causar enfermedades.";
			document.getElementById("fifthPara").innerHTML="La mayoría de los casos actuales de influenza aviar fueron causados por el contacto con el ganado. Sin embargo, tanto las aves silvestres como los pollos también deben tratarse con cuidado. Otros mamíferos, como gatos, perros, osos, mapaches, las ratas y los ratones pueden infectarse, pero es muy poco probable que lo propaguen.";
			document.getElementById("sixthPara").innerHTML="Los síntomas de la influenza aviar son comunes, incluso de un resfriado. Hay algunos síntomas muy comunes que indican influenza aviar, pero tener uno o dos no debería ser motivo de preocupación.";

			document.getElementById("seventhPara").innerHTML="Los síntomas de la influenza aviar son muy similares a los de otros tipos de influenza. Para asegurarse de que no tiene influenza aviar, debe consultar con un médico para que pueda hacerse la prueba y recibir la atención adecuada.";
			document.getElementById("serSymp").innerHTML="Síntomas graves:";
			document.getElementById("altCon").innerHTML="Conciencia alterada";
			document.getElementById("fev").innerHTML="Fiebre";
			document.getElementById("seizure").innerHTML="Ataque";
			document.getElementById("shortBreath").innerHTML="Falta de Aliento";

			document.getElementById("mildSymp").innerHTML="Síntomas leves:";
			document.getElementById("cough").innerHTML="Tos";
			document.getElementById("diarrhea").innerHTML="Diarrea";
			document.getElementById("eyeRed").innerHTML="Enrojecimiento o irritación ocular";
			document.getElementById("fatigue").innerHTML="Fatiga";
			document.getElementById("headache").innerHTML="Dolor de cabeza";
			document.getElementById("muscleAche").innerHTML="Dolor muscular";
			document.getElementById("nausea").innerHTML="Náusea";
			document.getElementById("runNose").innerHTML="Secreción nasal";
			document.getElementById("soreT").innerHTML="Dolor de garganta";
			document.getElementById("vomit").innerHTML="Vómito";

			document.getElementById("eighthPara").innerHTML="El enrojecimiento de los ojos y los síntomas relacionados con la respiración son los más comunes para la influenze aviar. Si no tiene los síntomas más comunes, pero tiene algunos de los otros en esta lista, debe visitar a un médico.";
			document.getElementById("ninthPara").innerHTML="La mayoría de las enfermedades tienen una tasa de mortalidad relativamente baja. Este no es el caso de la gripe aviar, que tiende a matar a muchos de los que sabemos que están infectados. Este número puede estar influenciado por la facilidad con la que se confunde con otros tipos de gripe, lo que puede llevar a que las personas sean menos propensas a saber que la tienen para casos más leves, pero aún así se debe tener mucho cuidado.";
			document.getElementById("tenthPara").innerHTML="de los que se han infectado con la influenza aviar, históricamente, han <b class='TabletGothicBold'>muerto.</b>  Sin embargo, los casos más recientes han sido relativamente leves.";

			document.getElementById("fourthSub").innerHTML="Seguridad:";
			document.getElementById("fourthMain").innerHTML="¿Cómo Puedo Mantenerme Saludable?";
			document.getElementById("eleventhPara").innerHTML="Debe tenerse en cuenta que la influenza aviar es extremadamente rara en los seres humanos. Sus probabilidades de contraerla pueden reducirse siguiendo las pautas de seguridad y evitando a los animales que sabe que están enfermos.";
			document.getElementById("twelfthPara").innerHTML="Si no tienes que trabajar con pollos, lo mejor es evitarlos tanto como sea posible. No coma huevos crudos ni pollo. Si es posible, evite tocar cualquier ropa de cama de pollo usada, saliva o heces. Asegúrese de usar el equipo adecuado para protegerse si tiene que tocar cualquiera de estas cosas.";
			document.getElementById("thirteenthPara").innerHTML="La cría de pollos ha recibido la mayoría de las noticias relacionadas con la influenza aviar, debido a las matanzas masivas que se han utilizado para evitar la propagación del virus dentro de la cantidad a menudo enorme de aves que cada granja tiene. Sin embargo, actualmente los pollos no presentan el mayor riesgo de propagar la influenza aviar a los seres humanos.";
			document.getElementById("fourteenthPara").innerHTML="La ganadería lechera ha causado la mayoría de los casos actuales de influenza aviar. Evite los líquidos corporales y el polvo de la vaca de su hábitat tanto como sea posible, especialmente si usted está expuesto con frecuencia. Use el equipo adecuado y lave cualquier cosa que entre en contacto con ellos.";
			document.getElementById("fifteenthPara").innerHTML="Los alimentos de los animales enfermos se retiran del suministro de alimentos. Esto no significa que no se deba tomar precauciones adicionales para prevenir enfermedades. Después de todo, un animal enfermo puede haber sido omitido debido a no tener ningún síntoma.";
			document.getElementById("sixteenthPara").innerHTML="Si los alimentos han sido preparados adecuadamente, entonces no hay peligro de ello. Los productos lácteos deben pasteurizarse y la carne y los huevos deben cocinarse hasta el final. No toque ni manipule productos no preparados sin guantes y lávese <b class='TabletGothicBold'>siempre</b> las manos después.";
			document.getElementById("seventeenthPara").innerHTML="Se debe tener cuidado no solo con uno mismo, sino también con otros animales. Los animales enfermos deben mantenerse alejados de cualquier mamífero o ave para evitar la propagación de la influenza aviar.";
			document.getElementById("eighteenthPara").innerHTML="Se sabe que la influenza aviar también infecta a otros animales, como caballos, ratas, mapaches, perros, y los gatos. Tenga cuidado de que ninguna de sus mascotas y animales está en contacto con nada peligroso para que no le transmitan nada o se enfermen ellos mismos. La influenza aviar es tan peligrosa para ellos como lo es para ti.";
			document.getElementById("nineteenthPara").innerHTML="La influenza aviar es muy peligrosa, pero con los cuidados adecuados, este riesgo se puede evitar. Si los síntomas se detectan a tiempo, será más fácil y barato que la atención médica funcione correctamente.";

			document.getElementById("update").innerHTML="Obtener Noticias Recientes:";
			$('input[name="final"]').val("Inscríbase")
			document.getElementById("aboutTitle").innerHTML="Sobre Nosotros";
			document.getElementById("contact").innerHTML="Contáctanos";
			document.getElementById("insurance").innerHTML="Ayuda de Medicaid";
			document.getElementById("mission").innerHTML="Nuestra misión";
			document.getElementById("privacy").innerHTML="Centro de privacidad";
			document.getElementById("learn").innerHTML="Aprender más";
			document.getElementById("situation").innerHTML="Situación actual";
			

			document.getElementById("thanks").innerHTML="¡Muchas gracias!";
			document.getElementById("notice").innerHTML="Le enviaremos actualizaciones en breve.";
			document.getElementById("accept1").innerHTML="Entiendo";
			document.getElementById("wrongMail").innerHTML="Correo Electrónico no Válido";
			document.getElementById("format").innerHTML="El formato correcto es example@server.com";
			document.getElementById("accept2").innerHTML="Entiendo";

			document.getElementById("image1").setAttribute('alt', 'Mujer sosteniendo pollos');
			document.getElementById("image2").setAttribute('alt', 'Hombre anciano que guía vacas');
			document.getElementById("image3").setAttribute('alt', 'Un grupo trabajando en una granja');
		})
		$(".changeText").fadeIn(1000)

	}
`	`
	function EnglishSwitch(){
		document.getElementById("masterLang").innerHTML="ENG";

		$(".changeText").fadeOut(250, function(){
			document.getElementById("infoButton").innerHTML="Signs and Dangers";
			document.getElementById("safeButton").innerHTML="Safety";
			document.getElementById("firstSub").innerHTML="Staying Safe From";
			document.getElementById("firstMain").innerHTML="The Deadly Bird Flu";
			document.getElementById("secSub").innerHTML="Bird Flu:";
			document.getElementById("secMain").innerHTML="What Is It and Why Is It Dangerous?";
			document.getElementById("firstPara").innerHTML="The bird flu is an illness mostly spread by birds. Recently, cattle have also started spreading bird flu. Most often, this is either the H5N1 or H7N9 virus. Though it is not likely to become a pandemic, it has been mutating in ways that could become a problem.";
			document.getElementById("secPara").innerHTML="Bird flu can't be spread between people yet. However, animals can get people sick and cause severe illness and death. Because of the way it spreads, people who work closely with animals are the most at risk of getting sick. Farmers are the most likely to get sick, but so are those who aren't careful around animals.";
			
			document.getElementById("thirdSub").innerHTML="Signs and Dangers:";
			document.getElementById("thirdMain").innerHTML="How Do You Get It and Know You Have It?";
			document.getElementById("thirdPara").innerHTML="The spread of bird flu can be a major concern since it spreads extremely rapidly between birds. However, it is not contagious between people and it is rather hard to catch from animals. Killing sick animals is usually best to stop the spread of bird flu.";
			document.getElementById("fourthPara").innerHTML="People get bird flu mainly from contact with animals or their body fluids or excretions. This can include milk, raw eggs, poop, saliva, or droplets from their breath. It can also be spread by both live and dead animals. Contact with either should be done carefully. Eating uncooked animal products or drinking raw milk can also cause sickness.";
			document.getElementById("fifthPara").innerHTML="Most current cases of bird flu were caused by contact with cattle. However, both wild birds and chickens should also be treated with care. Other mammals, such as cats, dogs, bears, raccoons, rats, and mice, are able to be infected but are very unlikely to spread it.";
			document.getElementById("sixthPara").innerHTML="Bird flu's symptoms are common to see, even from a head cold. There are a few very common symptoms that indicate bird flu, but having one or two should not be cause for concern.";

			document.getElementById("seventhPara").innerHTML="The symptoms of bird flu are very similar to other types of the flu. To make sure you do not have bird flu, you need to check in with a doctor so that you can get tested and get appropriate care.";
			document.getElementById("serSymp").innerHTML="Serious symptoms:";
			document.getElementById("altCon").innerHTML="Altered consciousness";
			document.getElementById("fev").innerHTML="Fever";
			document.getElementById("seizure").innerHTML="Seizure";
			document.getElementById("shortBreath").innerHTML="Shortness of breath";

			document.getElementById("mildSymp").innerHTML="Mild symptoms:";
			document.getElementById("cough").innerHTML="Cough";
			document.getElementById("diarrhea").innerHTML="Diarrhea";
			document.getElementById("eyeRed").innerHTML="Eye redness or irritation";
			document.getElementById("fatigue").innerHTML="Fatigue";
			document.getElementById("headache").innerHTML="Headache";
			document.getElementById("muscleAche").innerHTML="Muscle ache";
			document.getElementById("nausea").innerHTML="Nausea";
			document.getElementById("runNose").innerHTML="Runny nose";
			document.getElementById("soreT").innerHTML="Sore throat";
			document.getElementById("vomit").innerHTML="Vomiting";

			document.getElementById("eighthPara").innerHTML="Redness in your eyes and symptoms related to breathing are the most common for bird flu. If you do not have the most common symptoms, but you have some of the others on this list, you should still visit a doctor.";
			document.getElementById("ninthPara").innerHTML="Most diseases have a relatively low mortality rate. This is not the case for bird flu, which tends to kill a lot of those we know are infected. This number may be influenced by how easily confused it is with other types of flu, which may lead to people being less likely to know they have it for milder cases, but extreme care should still be taken.";
			document.getElementById("tenthPara").innerHTML="of those who have been infected with bird flu, historically, have <b class='TabletGothicBold'>died.</b> However, most recent cases have been relatively mild.";

			document.getElementById("fourthSub").innerHTML="Safety:";
			document.getElementById("fourthMain").innerHTML="How Can I Stay Healthy?";
			document.getElementById("eleventhPara").innerHTML="It should be kept in mind that bird flu is extremely rare in humans. Your chances of getting it can be lowered by following safety guidelines and avoiding animals you know are sick.";
			document.getElementById("twelfthPara").innerHTML="If you do not have to handle chickens, it is best to avoid them as much as possible. Do not eat raw eggs or chicken. If possible, avoid touching any used chicken bedding, saliva, or feces. Ensure that you use proper equipment to protect yourself if you have to touch any of these things.";
			document.getElementById("thirteenthPara").innerHTML="Chicken farming has received the most news related to bird flu, due to the massive killings that have been used to prevent spreading the virus within the often huge numbers of birds each farm has. However, chickens do not currently present the greatest risk of spreading bird flu to humans.";
			document.getElementById("fourteenthPara").innerHTML="Dairy farming has caused most of the current cases of bird flu. Avoid cow’s body fluids and dust from their habitat as much as possible, especially if you are frequently exposed. Use proper equipment and wash anything that comes in contact with them.";
			document.getElementById("fifteenthPara").innerHTML="Food from sick animals is removed from the food supply. This does not mean that extra care should not be taken to prevent sickness. After all, a sick animal may have been missed due to not having any symptoms.";
			document.getElementById("sixteenthPara").innerHTML="If food has been properly prepared, then there is no danger from it. Dairy must be pasteurized and meat and eggs must be cooked all the way through. Do not touch or handle unprepared products without gloves and <b class='TabletGothicBold'>always</b> wash your hands afterwards.";
			document.getElementById("seventeenthPara").innerHTML="Care should be taken not only for yourself but for other animals as well. Sick animals should be kept away from any mammals or birds to prevent spreading bird flu.";
			document.getElementById("eighteenthPara").innerHTML="Bird flu has been known to infect other animals as well, such as horses, rats, raccoons, dogs, and cats. Take caution that none of your pets and animals are coming in contact with anything dangerous so that they do not spread anything to you or get sick themselves. Bird flu is as highly dangerous for them as much as it is for you.";
			document.getElementById("nineteenthPara").innerHTML="Bird flu is very dangerous, but with appropriate care, this risk can be avoided. If symptoms are noticed early, it will be easier and cheaper for healthcare to work properly.";

			document.getElementById("update").innerHTML="Get Live Updates:";
			$('input[name="final"]').val("Sign Up")
			document.getElementById("aboutTitle").innerHTML="About Us";
			document.getElementById("contact").innerHTML="Contact Us";
			document.getElementById("insurance").innerHTML="Medicaid Help";
			document.getElementById("mission").innerHTML="Our Mission";
			document.getElementById("privacy").innerHTML="Privacy Center";
			document.getElementById("learn").innerHTML="Learn More";
			document.getElementById("situation").innerHTML="Current Situation";
		
			document.getElementById("thanks").innerHTML="Thank you!";
			document.getElementById("notice").innerHTML="We will be emailing you with updates shortly.";
			document.getElementById("accept1").innerHTML="Got it";
			document.getElementById("wrongMail").innerHTML="Invalid Email";
			document.getElementById("format").innerHTML="Correct formatting is example@server.com";
			document.getElementById("accept2").innerHTML="Got it";

			document.getElementById("image1").setAttribute('alt', 'Woman holding chickens');
			document.getElementById("image2").setAttribute('alt', 'Old man leading cows');
			document.getElementById("image3").setAttribute('alt', 'A group working in a field');
		})
		$(".changeText").fadeIn(1000)
	}

	function validateEmail(mailAddress){
		const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

		return emailPattern.test(mailAddress);

	}
	
	// INITIALIZATION
	
	
});