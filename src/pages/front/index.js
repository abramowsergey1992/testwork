document.addEventListener('DOMContentLoaded', function() {
  const allSelects = document.querySelectorAll('.select select');
  
  allSelects.forEach(function(originalSelect) {

    const placeholder = originalSelect.getAttribute('placeholder') || 'Выберите вариант';

    const customSelect = document.createElement('div');
    customSelect.className = 'custom-select';
    
    const header = document.createElement('div');
    header.className = 'custom-select__header';
    
    const currentText = document.createElement('span');
    currentText.className = 'custom-select__current';
    currentText.textContent = placeholder;
    
    const icon = document.createElement('span');
    icon.className = 'custom-select__icon';
    icon.innerHTML = `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M14.4554 8.14286C14.4554 8.07143 14.4197 7.99107 14.3661 7.9375L13.9197 7.49107C13.8661 7.4375 13.7857 7.40179 13.7143 7.40179C13.6429 7.40179 13.5625 7.4375 13.509 7.49107L10 11L6.49111 7.49107C6.43753 7.4375 6.35718 7.40179 6.28575 7.40179C6.20539 7.40179 6.13396 7.4375 6.08039 7.49107L5.63396 7.9375C5.58039 7.99107 5.54468 8.07143 5.54468 8.14286C5.54468 8.21429 5.58039 8.29464 5.63396 8.34822L9.79468 12.5089C9.84825 12.5625 9.92861 12.5982 10 12.5982C10.0715 12.5982 10.1518 12.5625 10.2054 12.5089L14.3661 8.34822C14.4197 8.29464 14.4554 8.21429 14.4554 8.14286Z" fill="currentColor"/></svg>`;
    
    header.appendChild(currentText);
    header.appendChild(icon);
    
    const dropdown = document.createElement('div');
    dropdown.className = 'custom-select__dropdown';
    
    const options = originalSelect.querySelectorAll('option');
    options.forEach(function(option) {
      const item = document.createElement('div');
      item.className = 'custom-select__item';
      item.dataset.value = option.value;
      item.textContent = option.textContent;
      
      if (option.selected) {
        currentText.textContent = option.textContent;
        currentText.classList.add('custom-select__current--selected');
        item.classList.add('custom-select__item--selected');
      }
      
      dropdown.appendChild(item);
    });
    
    customSelect.appendChild(header);
    customSelect.appendChild(dropdown);
    
    originalSelect.style.display = 'none';
    originalSelect.parentNode.appendChild(customSelect);
    
    let isOpen = false;
    
    header.addEventListener('click', function(e) {
      e.stopPropagation();
      isOpen = !isOpen;
      
      if (isOpen) {
        dropdown.style.display = 'block';
        header.classList.add('custom-select__header--open');
      } else {
        dropdown.style.display = 'none';
        header.classList.remove('custom-select__header--open');
      }
    });
    
    dropdown.addEventListener('click', function(e) {
      const item = e.target.closest('.custom-select__item');
      if (!item) return;
      
      originalSelect.value = item.dataset.value;
      
      const event = new Event('change');
      originalSelect.dispatchEvent(event);
      
      currentText.textContent = item.textContent;
      currentText.classList.add('custom-select__current--selected');
      
      const allItems = dropdown.querySelectorAll('.custom-select__item');
      allItems.forEach(function(el) {
        el.classList.remove('custom-select__item--selected');
      });
      
      item.classList.add('custom-select__item--selected');
    
	  
      isOpen = false;
      dropdown.style.display = 'none';
      header.classList.remove('custom-select__header--open');
    });
    document.addEventListener('click', function() {
      isOpen = false;
      dropdown.style.display = 'none';
      header.classList.remove('custom-select__header--open');
    });
    
    customSelect.addEventListener('click', function(e) {
      e.stopPropagation();
    });
  });
  document.querySelectorAll('.range__range').forEach(range=>{
	range.addEventListener('input', function(e) {
		console.log(range)
	const percent = range.value + '%';
  	range.closest('.range').querySelector('.range__procent').textContent = percent;
	});
  })



  // Загрузка файла

  const fileInputs = document.querySelectorAll('.file__input');
  
  
  const config = {
    allowedTypes: ['application/pdf', 'application/msword', 
                   'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
                   'text/plain', 'image/jpeg', 'image/png'],
    allowedExtensions: ['.pdf', '.doc', '.docx', '.txt', '.jpg', '.jpeg', '.png'],
    maxSize: 5 * 1024 * 1024, // 5MB
    maxLength: 50 // Максимальная длина имени файла
  };
  
  fileInputs.forEach(input => {
    const container = input.closest('.file');
    const front = container.querySelector('.file__front');
    const filenameSpan = container.querySelector('.file__filename');
    const errorSpan = container.querySelector('.file__error');
    
    const maxSize = input.dataset.maxSize ? parseInt(input.dataset.maxSize) : config.maxSize;
    const accept = input.getAttribute('accept') || '';
    
    input.addEventListener('change', function(e) {
      const file = this.files[0];
      
      // Сбрасываем предыдущие состояния
      front.classList.remove('has-file', 'error');
      errorSpan.classList.remove('visible');
      errorSpan.textContent = '';
      filenameSpan.textContent = '';
      
      if (!file) {
        return;
      }
      
      if (file.size > maxSize) {
        showError(`Файл слишком большой. Максимальный размер: ${formatBytes(maxSize)}`);
        resetInput();
        return;
      }
      
      if (file.name.length > config.maxLength) {
        showError(`Имя файла слишком длинное. Максимум ${config.maxLength} символов`);
        resetInput();
        return;
      }
      
      if (!isFileTypeValid(file, accept)) {
        showError(`Недопустимый формат файла. Разрешены: ${accept || config.allowedExtensions.join(', ')}`);
        resetInput();
        return;
      }
      
      front.classList.add('has-file');
      filenameSpan.textContent = truncateFilename(file.name, 30);
      filenameSpan.title = file.name;
    });
    
    function isFileTypeValid(file, acceptAttr) {
      if (!acceptAttr) {
        return config.allowedTypes.includes(file.type);
      }
      
      const extensions = acceptAttr.split(',').map(ext => ext.trim());
      const fileExtension = '.' + file.name.split('.').pop().toLowerCase();
      
      return extensions.some(ext => {
        if (ext.startsWith('.')) {
          return fileExtension === ext.toLowerCase();
        } else if (ext.includes('/*')) {
          const mainType = ext.split('/')[0];
          return file.type.startsWith(mainType);
        }
        return file.type === ext;
      });
    }
    
    function showError(message) {
      front.classList.add('error');
      errorSpan.textContent = message;
      errorSpan.classList.add('visible');
    }
    
    function resetInput() {
      input.value = '';
    }
    
    front.addEventListener('dragover', function(e) {
      e.preventDefault();
      this.style.backgroundColor = '#e3f2fd';
    });
    
    front.addEventListener('dragleave', function(e) {
      e.preventDefault();
      this.style.backgroundColor = '';
    });
    
    front.addEventListener('drop', function(e) {
      e.preventDefault();
      this.style.backgroundColor = '';
      
      if (e.dataTransfer.files.length) {
        input.files = e.dataTransfer.files;
        input.dispatchEvent(new Event('change'));
      }
    });
  });
  
  function formatBytes(bytes, decimals = 2) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
  }
  
  function truncateFilename(filename, maxLength) {
    if (filename.length <= maxLength) return filename;
    const extension = filename.split('.').pop();
    const name = filename.substring(0, filename.lastIndexOf('.'));
    const truncatedName = name.substring(0, maxLength - extension.length - 4) + '...';
    return truncatedName + '.' + extension;
  }
});

