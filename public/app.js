$(function(){
  const API = '/api/vehicles';
  let editId = null;

  function load(q){
    const url = q ? API + '?q=' + encodeURIComponent(q) : API;
    $.get(url, function(data){
      renderTable(data);
    });
  }

  function renderTable(items){
    let html = '<table class="table table-bordered"><thead><tr><th>No</th><th>No Registrasi</th><th>Nama Pemilik</th><th>Merk</th><th>Tahun</th><th>Kapasitas</th><th>Warna</th><th>Bahan Bakar</th><th>Action</th></tr></thead><tbody>';
    items.forEach((v,i)=>{
      html += `<tr><td>${i+1}</td><td>${v.noRegistrasi}</td><td>${v.namaPemilik}</td><td>${v.merk||''}</td><td>${v.tahun||''}</td><td>${v.kapasitas||''}</td><td>${v.warna||''}</td><td>${v.bahanBakar||''}</td><td><button class="btn btn-sm btn-info detail" data-id="${v.noRegistrasi}">Detail</button> <button class="btn btn-sm btn-warning edit" data-id="${v.noRegistrasi}">Edit</button> <button class="btn btn-sm btn-danger del" data-id="${v.noRegistrasi}">Delete</button></td></tr>`;
    });
    html += '</tbody></table>';
    $('#tableArea').html(html);
  }

  $('#btnSearch').click(function(){
    load($('#searchReg').val());
  });

  $('#btnAdd').click(function(){
    editId = null;
    $('#formVehicle')[0].reset();
    $('input[name=noRegistrasi]').prop('disabled', false);
    $('#modalForm').modal('show');
  });

  $('#tableArea').on('click', '.edit', function(){
    const id = $(this).data('id');
    $.get(API + '/' + id, function(data){
      editId = id;
      fillForm(data);
      $('input[name=noRegistrasi]').prop('disabled', true);
      $('#modalForm').modal('show');
    });
  });

  $('#tableArea').on('click', '.detail', function(){
    const id = $(this).data('id');
    $.get(API + '/' + id, function(data){
      editId = id;
      fillForm(data);
      $('input, textarea, select').prop('disabled', true);
      $('#saveBtn').hide();
      $('#modalForm').modal('show');
    });
  });

  $('#tableArea').on('click', '.del', function(){
    const id = $(this).data('id');
    if (!confirm('Anda yakin menghapus data ' + id + ' ?')) return;
    $.ajax({url: API + '/' + id, type: 'DELETE'}).done(function(){
      load($('#searchReg').val());
    });
  });

  function fillForm(data){
    const f = $('#formVehicle')[0];
    f.noRegistrasi.value = data.noRegistrasi || '';
    f.namaPemilik.value = data.namaPemilik || '';
    f.alamat.value = data.alamat || '';
    f.merk.value = data.merk || '';
    f.tahun.value = data.tahun || '';
    f.kapasitas.value = data.kapasitas || '';
    f.warna.value = data.warna || '';
    f.bahanBakar.value = data.bahanBakar || '';
    $('#saveBtn').show();
    $('input, textarea, select').prop('disabled', false);
  }

  $('#closeBtn').click(function(){
    $('#modalForm').modal('hide');
  });

  $('#saveBtn').click(function(){
    const form = $('#formVehicle')[0];
    const payload = {
      noRegistrasi: form.noRegistrasi.value.trim(),
      namaPemilik: form.namaPemilik.value.trim(),
      alamat: form.alamat.value.trim(),
      merk: form.merk.value.trim(),
      tahun: form.tahun.value.trim(),
      kapasitas: form.kapasitas.value.trim(),
      warna: form.warna.value,
      bahanBakar: form.bahanBakar.value.trim()
    };
    if (!payload.noRegistrasi || !payload.namaPemilik) { alert('No Registrasi dan Nama Pemilik wajib.'); return; }
    if (editId) {
      $.ajax({url: API + '/' + editId, type: 'PUT', data: JSON.stringify(payload), contentType: 'application/json'})
        .done(function(){ $('#modalForm').modal('hide'); load($('#searchReg').val()); });
    } else {
      $.ajax({url: API, type: 'POST', data: JSON.stringify(payload), contentType: 'application/json'})
        .done(function(){ $('#modalForm').modal('hide'); load($('#searchReg').val()); })
        .fail(function(xhr){ alert(xhr.responseJSON && xhr.responseJSON.error ? xhr.responseJSON.error : 'Error'); });
    }
  });

  // init
  load();
});
