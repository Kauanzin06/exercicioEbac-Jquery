$(document).ready(function() {
    

    
    
    $('#btn-adicionar').on('click', function(e) {
        e.preventDefault();
        if ($('#novaTarefa').val() === ''){
            ('#btn-adicionar').attr('disabled', true);
        }
        
        const novaTarefa = $('#novaTarefa').val();
        const itemLista = $ ('<li style ="display: none"></li>');
        $(`<input type="checkbox"><span>${novaTarefa}</span>`).appendTo(itemLista);
        $(`<button class="btn-excluir" type="button">Excluir</button>`).appendTo(itemLista);
        $(itemLista).appendTo('ul')
        $(itemLista).slideDown(1250);
        $('#novaTarefa').val('');
        
    }) 
    $('#lista-tarefas').on('change', 'input[type="checkbox"]' ,function() {
        if ($(this).is(':checked')){
            $(this).parent().css('text-decoration' , 'line-through');
        }else {
            $(this).parent().css('text-decoration', 'none');
        }
    })
    
    $('#lista-tarefas').on('click', '.btn-excluir' , function() {
        $(this).parent().fadeOut(800, function() {
            $(this).remove();
        });
    })
});