
// ! Ay Dizisi
const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];









// ! Html'den javascripte çekilen elemanlar

const addBox = document.querySelector(".add-box");
const popupBoxContainer =document.querySelector(".popup-box");
const popupBox = document.querySelector(".popup");
const closeBtn =document.querySelector("#close-btn");
const form =document.querySelector("form");
const wrapper = document.querySelector(".wrapper");
let popupTitle = document.querySelector("header p");
let submitBtn = document.querySelector("#submit-btn");





// ! localstorage'dan note verilerini al. Eğer localstorage'da note yoksa bunun başlangıç değerlerini boş dizi olarak belirle.

// * Aşağıda const yerine let dememizin nedeni sonradan ekleme yapacak olmamız.

let notes = JSON.parse(localStorage.getItem("notes")) || [] ;


// ! Yukarıda eğer boş dizi olma ihtimalini yazmazsak yani let notes = JSON.parse(localStorage.getItem("notes")) şeklinde devam edersek hata alırız. Bu unutulmamalı.

// ! Güncelleme işlemi için gereken değişkenler

let isUpdate = false;
let updateId = null;



// * Sayfa yüklendiğinde notları render eden fonksiyonu çalıştır. Bu proje için problem olmasa da büyük projelerde sorun olabilir. alışkanlık haline gelmelidir.

document.addEventListener("DOMContentLoaded",()=>{

    // * Sayfa yüklendiğinde notları render eden fonksiyonu çalıştır. Bu projede bunu yapmasak da sayfa çalışır. Bu proje için problem olmasa da büyük projelerde sorun olabilir. alışkanlık haline gelmelidir.

    // * Bu arada domcontentloaded sayfa yüksenmesi anlamına gelir, buradaki tetiklenme sayfanın yüklenmesidir.

renderNotes(notes);



});


// * addBox elemanına tıklanınca popup'ı aç

addBox.addEventListener("click",()=>{

// * popupBoxContainer && popupBox ı görünür kılmak için show classı ekle

popupBoxContainer.classList.add("show");
popupBox.classList.add("show");

// * Body'nin aşağı çekince kayıp arka rengin çıkmasınını, yani kaydırılmasını engelle.

document.querySelector("body").style.overflow="hidden";

});

// * closeBtn'e tıklanınca popup'ı kapat

closeBtn.addEventListener("click",()=>{
    // * popupBoxContainer && popupBox ı ekrandan gizlemek için show classını kaldır.



    popupBoxContainer.classList.remove("show");
    popupBox.classList.remove("show");

// * Body'nin aşağı çekince kayıp arka rengin çıkmasınını, yani kaydırılmasını popup kapatılınca auto yap.

document.querySelector("body").style.overflow="auto";

 // * Eğer update işlemi yapılmaz ve popup kapatılırsa popup'ı eski haline çevir

 isUpdate= false;
 updateId=null;
 popupTitle.textContent="New Note";
 submitBtn.textContent="Add Note";

//  *Formu resetle

form.reset();


});



// *formun gönderilmesini izle

form.addEventListener("submit",(e)=>{
    // * form'un sayfa yenilemesini engelle
         e.preventDefault();
    

        //  * Form içerisindeki input ve textarea'ya eriş

        const titleInput = e.target[0];
        const descriptionInput = e.target[1];

        // * input ve textarreanın değerlerine eriş ve başında sonunda boşluk varsa bunu kaldır.

        let title = titleInput.value.trim();
        let description = descriptionInput.value.trim();

    

        // * Eğer Inputlar boş bırakılmışsa uyarı ver.

       

        if(!title && !description){

alert("Lütfen formdaki gerekli kısımları doldurunuz!");


return; 

// * Burada return kullanımı ile if bloğu çalıştıktan sonras kodun devam etmesini engelledik. Eğer return kullanmasaydık, hem alert teb uyarı alıp hem de console a form gönderildi yazacaktık, fakat biz alert'ten lütfen gerekli kısımları doldurun uyarısı alacaksak form gönderilmemiştir,bunun için return'le döndürürüz.

}

        


/// Tarih verisini oluştur
let date = new Date();

// Gün,ay,yıl ve id değerleri oluştur
const day = date.getDate();
const month = months[date.getMonth()];
const year = date.getFullYear();
const id = date.getTime();


if(isUpdate){

    // * Güncelleme yapılmak istenen notu notes dizisi içerisinde bul.

    const findIndex = notes.findIndex((note)=>note.id==updateId);

    // * Index'i bilinen dizi elemanını güncelle

    notes[findIndex] ={

        title,
        description,
        id,
        date:`${month} ${day},${year}`,
    };

    // *Güncelleme modunu kapat ve popup içerisindeki elemanları eskiye çevir.

    isUpdate= false;
    updateId=null;
    popupTitle.textContent="New Note";
    submitBtn.textContent="Add Note";

    console.log(findIndex);
}
else{
    
    
    // * Note verisini yönetmek için bir obje oluştur.

    let noteInfo ={
    
        id,
        title,
        description,
        date:`${month} ${day},${year}`,
    };
    
    
    
    // * noteInfo'yu note ekle note , yani yeni bir ekleme yaptığımızda, yani noteInfo yeniden dolduruluğ gönderildiğinde, dizimize bir eleman gibi pushlarız.
    
    notes.push(noteInfo);
    }





// console.log(noteInfo);

// * // LocalStorage'a not dizisini ekle. Aşağıda gösterilmiş ve detaylı açıklama yapılmıştır.


localStorage.setItem("notes",JSON.stringify(notes));

// * Biz yukarıda artık noteInfo verisine erişiriz ve add new note yaptığımızda console da eriştiğimizden bu notu görürüz. Fakat bu console'da gördüğümüz note sayfa yenilendiğinde kaybolur. bundan dolayı yukarıda console.log(noteınfo) yani ekrana yazdırmayı kaldırıp local storage metodu ile verileri local storage da saklayacağız. Bu arada yukarıda pushlama yaptığımızdan, pushlama yaptığımız notes elemanını localstorage atarız, bundan dolayı noteInfo yerine stringify içerisine notes yazdık.

// *Input ve textarea elemanlarının içeriğini temizle, yani bu alana girdiğimiz verileri add note deyip gönderdiğimiz anda formun temizlenmesini sağla, biz burada aşağıdaki yorum satırına alınan yöntemden vazgeçip form resetle dedik;

// titleInput.value = "";
// descriptionInput.value="";

// * Form resetle

form.reset();

// * popupBoxContainer &&  popupBox ekrandan gizlemek için  show classını kaldır

// * Yukarıda verileri gönderdikten sonra formu temizledik, şimdi de kapatıyoruz.

popupBoxContainer.classList.remove("show");
popupBox.classList.remove("show");

// * Yukarıda popup'ın açılmasını sağlayan show classını silerek kapanmasını sağlıyoruz.

//* Body'nin kaydırılmasını auto'ya çevir
document.querySelector("body").style.overflow = "auto";

// * Yukarıda body'nin ekranın aşağıya kaydırılmasını auto'ya çevirmemizin nedeni popup açılınca sabitlemiştik fakat popup kapatılınca tekrardan hareketli hale auto ile çevirdik.



// * Notları render et burada da dememiz lazım

renderNotes(notes);

});



// const jsonData = JSON.parse(localStorage.getItem("notes"));

// console.log(jsonData);

// * Yukarıdaki şekilde aldığımızda ve tekrar add new notes yaptığımızda sayfayı yenilediğimizde eski eklediğimiz dizi ortadan kalkar ve son eklediğimiz yapı kalır, bundan dolayı yukarıdaki yöntemi yorum satırına alıp, yukarıda en üstte 30'lu satırlarda, bu yapıyı bir dizi gibi gösterdik, ve boş bırakılırsa boş dizi eklenmesini istedik, 130'uncu satırlarda her doldurulan popup'ı yeni bir dizi gibi yapımıza pushlamasını istedik ve hemen aşağısında stringe çevirdik, bu şekilde veriler artık kaybolmuyor ve dizimiizin içerisine yeni bir dizi elemanı olarak ekleniyor. Aşağıda da console a yazdırdık.








// * Notları arayüze render edecek fonksiyon

function renderNotes(notes) {

    // ! Mevcut notları kaldır

    document.querySelectorAll(".note").forEach((li)=>li.remove());

    // * queryselectorall dememizin nedeni birden fazla note elemanı olmasıdır. queryselector dediğimizde birden fazla note elemanı olursa bunlardan sadece birini alır, queryselectorall ise hepsini alır. Birden fazlasını aldığından dolayı bunu dizi şeklinde dönderir. queryselector dediğimizde obje alır ve biz obje üzerinde dizi metodu kullanamayız. ondan queryselectorall yaptıkk yukarıda.

    // * Note dizisindeki herbir eleman için birer note kartı oluşur. Bir dizinin her elemanı için bir komutu çalıştırmak adına forEach kullanırız. forEach içerisine de bir komut veririz. Biz aşağıda let  ile note değişkeni oluşturduk ve ekrana oluşturduğumuz note bölümünü eklemek için html'de note için oluşturduğumuz bölüme eşitleriz. Burada html ekini backtick içerisine yapıştırırız çünkü bu bir dinamik işlemdir.

    // * note dizisindeki her bir elemanı dön

 notes.forEach((note)=>{

    // * Note dizisindeki herbir eleman için birer note kartı oluştur.

    // * Note elemanını ayırt edebilmemiz için bu elemana bir id ata. Bir elemana id atamak için bunu data özelliği olarak atarız.

    // * Aşağıda oluşturduğumuz her bir note elemanına id özelliği atayarak özelleştirdik ve bunları data-id adında yaptık, data özelliğiyle.

    let noteEleman =`<li class="note" data-id ="${note.id}"

        <!-- * Note Details -->

        <div class="details">

            <!-- * Title & Description -->

            <p class="title">${note.title}</p>
            <p class="description">${note.description}</p>



        </div>

        <!-- * Bottom -->
           

       <div class="bottom">

        <span>${note.date}</span>
        <div class="settings">

            <!-- *Icon -->
            <i class='bx bx-dots-horizontal-rounded' ></i>


            

            <!-- * Menu -->

            <ul class="menu">

                <li class="editIcon">

                    <i class='bx bx-edit' ></i>Düzenle

                    
                </li>


                


                <li class="deleteIcon">

                    <i class='bx bx-trash-alt' ></i>Sil

                    
                </li>




            </ul>

        </div>




       </div>





      </li>`;


    //   * insertAdjantHtml metodu bir elemanı bir html elemanına göre  yerleştirmek için kullanılır.Bu metot hangi konuma ekleme yapılacağı ve hangi elemanın ekleneceğini belirlememizi ister.
    
     addBox.insertAdjacentHTML("afterend",noteEleman);
 });



}

// ! Yukarıda html içerisine deleteIcon ve editIcon classlarını eklememizin nedeni,i için atanmış classları kullanırsak sadece icona tıklandığında bir karşılık alacağımızdandır, bir o bölümüm yazısı ve iconuyla beraber aynı eylemi yapmasını istiyoruz ve bundan dolayı daha kapsayıcı bir class atadık.

renderNotes(notes);

// * Menu kısmının görünürlüğünü ayarlayan fonksiyon

function showMenu(eleman){

    // ! parentElement==> Bir elemanın kapsayıcısına erişmek için kullanılır.

    // * Dışarıdan gelen elemanın kapsayıcısına show classını ekle.

    eleman.parentElement.classList.add("show");

    
// * Eklenen show classını üç nokta haricinde bir yere tıklanırsa kaldır.

document.addEventListener("click",(e)=>{

    // * Tıklanılan eleman üç nokta (i etiketi) değilse ya da kapsam dışarısına tıklandıysa

if(e.target.tagName != "I" || e.target != eleman){

    // * Kapsam dışarısına tıklandıysa show classını kaldır

    // ! != eşit değildir anlamı sağlar, || ise ya da anlamı sağlar. bu tarz eşit değildir ifadeleri i gibi, div ya da p gibi ifadelere karşı yazılıyorsa bu ifadeler "" içerisinde büyük yazılmalıdır. "I" ya da "DIV" gibi.



eleman.parentElement.classList.remove("show");


}


});


}



// * Wrapper kısmındaki tıklanmaları izle

wrapper.addEventListener("click",(e)=>{

    // * Eğer üç noktaya tıklandıysa

    // ! Aşağıdaki contains içerir anlamına gelir. e.target.classList 3 nokta içeriyorsadır if bloğunun karşılığı

if(e.target.classList.contains("bx-dots-horizontal-rounded")) {

    // * Show menu fonksiyonunu çalıştır.

   showMenu(e.target);




}

// * Eğer sil butonuna tıklandıysa

else if(e.target.classList.contains("deleteIcon")){

    // * Kullanıcıdan silme işlemi için onay al

    const res = confirm("Bu notu silmek istediğinize emin misiniz?");

// * Eğer kullanıcı silme işlemini kabul ettiyse

if(res){

    // ! Boolean değerler noktasında Aksini belirtmediği müddetçe res yukarıdaki şekliyle true anlamına gelir. Res'i response'nin kısaltılmışı olarak kullandık, bir değişkendir. if'in içerisine if(res) yazdığımızda if(res==="true") anlamına da gelir. Boolean değerler metodunda aksini belirtmediğiniz müddetçe değişkenin ismini yazdığımızda bu true gelir, false ise şöyle gösterilir, if(!res) şeklinde, yani res değişkenini true sayıyorsak önüne ! koyduğumuzda false olur.

// *parentElement ile bir elemanın kapsam elemanına eriştik. Ama kapsam eleman sayısı arttıkça bunu yapmamız bir hayli zorlaşır. Bunun yerine closest metodu kullanırız. Bu metot belirtilen class ya da id'ye göre  en yakın elemana erişmek için kullanılır.

// * Parentelement komutu kapsam elemanına götürür. biz sile tıkladığımızda note silden birkaç kapsam eleman ötededir ve ona gitmek için şu şekilde birkaç kapsam eleman, yani parentelement komutu ard arda kullanmak zorundayız; "console.log(e.target.parentElement.parentElement.parentElement.parentElement);" , Bu kullanımı daha da kolaylaştırmak için closest() komutu kullanılır. Bu en yakın anlamına gelir bizi istediğimiz kapsam elemanına götürür. Note mu gitmek istiyoruz. closest(".note") deriz. Sayısız parentelemant kullanımından kurtuluruz. yukarıda olduğu gibi.


// * Tıklanılan elemanın kapsayıcısı olan note kartına eriş

    const note =(e.target.closest(".note"));

    // *Erişilen note kartının id'sine eriş

// * Bir elemanın datalarına, ki içerisinde id de vardır, dataset ile erişilir. Fakat dediğimiz gibi birçok data barındırabileceğinden map yapısı olarak döndürür. Biz bunun içerisindeki id'ye ise aşağıdaki gibi erişiriz.

// * Biz console.log(note.dataset.id); şekliyle id'ye erişiriz fakat bu bir string elemandır. bunu numbera çevirmek için aşağıdaki gibi parseInt kullanırız.

    const notedId = parseInt(note.dataset.id);

    // * Id'si bilinen note'u note dizisinden kaldır

    // * Elimizde bir dizi var ve biz bu diziden elimizde id'si belli olan dışındakileri iştiyoruz, biz burada splice ve filter metotlarını kullanabiliriz ama şimdilik bu giriş projemiz olduğu için filter metodunu kullanacağız ve elimizdeki id'ye eşit olmayan note dizilerini isteyeceğiz. Filter belirtilen bir şart ile ilgili dizileri ya da diziyi filtrelememizi sağlar. 

    // *  Bizim buradaki amacımız misal id'si 1 ve 2 olan 2 dizinin bununduğunu düşünelim ve biz id'si 1 olanı silmek isteyelim, burada silmek aslında id'si 1 olanı çıkarıp asılnda 2 olanı tutmak değil midir, yani biz 2 olanı sadee tutarsak yani filtrelersek aslında 1 olanı silmiş oluruz.

    // * Biz ne yapacağız o zaman, notes dizisini filterlayacağız, bunu call back functionla başka bir isme, aşağıda note, atayacağız, ve buradaki trick, note'un id'si bizim yukarıda belirttiğimiz noteId'ye eşit değilse fonksiyonunu yazarız. çünkü bu diğer elemanları getirir, yani id'si aynı olmayanları ve biz bu aynı olmayanları kümemizde tutarak aslında belirttiğimiz id'yi silmiş oluruz.

    // * Biz yukarıdaki belirttiğimiz işlemi yapıp geri döndürmesini istiyoruz, bu notes.filter((note)=>{return note.id!=notedId}) şu şekilde yani return ile yapılır, ama bu bir call back function ve ilgili return işlemi tek satırla yazılmış, bunun anlamı, biz bunu return kullanmadan aşağıdaki şekilde de yaparız anlamına gelir. Biz bunu notes.filter((note)=> note.id!=notedId) yaparız ve notes dizisine eşitleyerek, notes dizisini güncelleriz.

    notes = notes.filter((note)=> note.id!=notedId);

//  * Biz yukarıda silme işlemi sonrası notes dizisini güncelledik fakat hala sadece yazdırma sonucu eksildiğini görürüz ve applicationda değişmeden durur bundan dolayı localstorage'da da güncellemeliyiz. Aşağıda bunu yapacağız. Bu arada localstorage bizden string ifade istediğinden json.stringify ile stringe çeviririz

// * Localstorage'da güncelle

localStorage.setItem("notes",JSON.stringify(notes));

// * Artık sil'e tıkladığımızda ilgili elemanın application bölümünden silindiğini görürüz.Ve ekranı yenilersek ekrandan da silinir. Bunun nedeni noteları sayfaya renderlayan fonksiyondur. Bu fonsiyon bir sayfa yüklendiğinde,2 buraya not eklendiğinde çalışır. Bundan dolayı yenilenmeden sayfada sildiğimiz elemanın kalktığını göremeyiz. Bundan dolayı bizim notları anında gözlemleyebilmemiz, bir sayfa yüklendiğinde, 2 buradaki formun gönderilmesiyle olur. Bundan dolayı biz bir ekleme daha yaparız ve aşağıda tekrar render ederiz.

// * Notları render et.

renderNotes(notes);

}





}


// * Eğer düzenle butonuna tıklandıysa

else if(e.target.classList.contains("editIcon")){


// * Tıklanılan editIcon butonunun kapsayıcısı olan note elemanına eriş.

const note = e.target.closest(".note");

// *Erişilen note'un id'sine eriş

const noteId = parseInt(note.dataset.id);

// * Erişilen notu notes dizisi içerisinde bul

const foundedNote = notes.find((note)=>note.id==noteId);

// *Popup'ı güncelleme moduna sok

isUpdate = true;
updateId =noteId;

// * Popup2ı görünür kıl

popupBoxContainer.classList.add("show");
popupBox.classList.add("show");

// *Popup içerisindeki input ve textarea'ya notun title ve description değerlerini ata

// * Aşağıda yapılan düzenle tuşuna tıkladığımızda gördüğümüz form içerisindeki önceden girilmiş title ve description bölümleri kendilerini aynı şekilde koruduğu için o değerleri aynen bulup foundedtitle ve foundednotedescription bölümüne atamak. Bu şekilde düzenle kısmına tıklandığında yukarıda dediğimiz şekilde ilk girilen değerleri görürüz. Yani ilk verileri düzenleye tıkladığımızda açılan popup'a atıypruz.

form[0].value=foundedNote.title
form[1].value=foundedNote.description

// * Popup içerisindeki title ve add buttının içeriğini update moduna göre düzenle. 

// * Burada yapılmak istenen düzenle kısmına tıklandığında açılan popup'ın üstünde new note değilde update note yazsın, diğer noktada ise gönder yazsın istiyoruz. Yani ilkkez note eklemedeki gibi olmasınlar istiyoruz.Buna javascript noktasında yukarıda erişiriz. Yukarıda , en başta queryselector ile popuptitle ve submitbtn'e ulaştık, aşağıda ise düzenle kısmı için tekrardan adlandırdık, istediğimiz adlar popuptitle'ın update note, submitbtn'in ise update olması, aşağıda yapıldığı gibi, ilk başta hata aldık çünkü yukarıda queryselector kısmını const'a eşitleyip aşağıda değiştirmeye kaltık, ondan yukarıdaki queryselectorları let yaptık;

popupTitle.textContent="Update Note";

submitBtn.textContent="Update";

console.log(foundedNote);



}
});


