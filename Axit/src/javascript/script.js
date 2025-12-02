function openMenu1() {
    document.getElementById("tab_1").classList.toggle('actived');
    document.getElementById("tab_2").classList.toggle('actived');
    document.getElementById("tab_3").classList.toggle('actived');
    document.getElementById("tab_4").classList.remove('actived');
    document.getElementById("tab_5").classList.remove('actived');
    document.getElementById("tab_6").classList.remove('actived');
    document.getElementById("tab_7").classList.remove('actived');
    document.getElementById("tab_8").classList.remove('actived');
    document.getElementById("tab_9").classList.remove('actived');
}
function openMenu2() {
    document.getElementById("tab_4").classList.toggle('actived');
    document.getElementById("tab_5").classList.toggle('actived');
    document.getElementById("tab_6").classList.toggle('actived');
    document.getElementById("tab_1").classList.remove('actived');
    document.getElementById("tab_2").classList.remove('actived');
    document.getElementById("tab_3").classList.remove('actived');
    document.getElementById("tab_7").classList.remove('actived');
    document.getElementById("tab_8").classList.remove('actived');
    document.getElementById("tab_9").classList.remove('actived');
}
function openMenu3() {
    document.getElementById("tab_7").classList.toggle('actived');
    document.getElementById("tab_8").classList.toggle('actived');
    document.getElementById("tab_9").classList.toggle('actived');
    document.getElementById("tab_4").classList.remove('actived');
    document.getElementById("tab_5").classList.remove('actived');
    document.getElementById("tab_6").classList.remove('actived');
    document.getElementById("tab_1").classList.remove('actived');
    document.getElementById("tab_2").classList.remove('actived');
    document.getElementById("tab_3").classList.remove('actived');
}