    $(function(){
    var $paragraphs = $('p')
    var $mainTitle = $('#mainTitle')
    var $info = $('.info')
    var $btn1 = $('#hideBtn')
    var $btn2 = $('#showBtn')
    
    $btn1.on('click', function(){
        $paragraphs.hide()
        
    })
    
    $btn2.on('click', function(){
        $paragraphs.show()
        
    })
    });