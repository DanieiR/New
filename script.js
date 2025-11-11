let selectedFiles = [];

const fileInput = document.getElementById('fileInput');
const imageList = document.getElementById('imageList');
const convertBtn = document.getElementById('convertBtn');
const convertButton = document.getElementById('convertButton');
const results = document.getElementById('results');
const qualitySlider = document.getElementById('quality');
const qualityValue = document.getElementById('qualityValue');

// Update quality value display
qualitySlider.addEventListener('input', (e) => {
    qualityValue.textContent = e.target.value;
});

// File input change event
fileInput.addEventListener('change', handleFiles);

// Drag and drop functionality
const uploadLabel = document.querySelector('.upload-label');

uploadLabel.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadLabel.classList.add('dragover');
});

uploadLabel.addEventListener('dragleave', () => {
    uploadLabel.classList.remove('dragover');
});

uploadLabel.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadLabel.classList.remove('dragover');
    const files = Array.from(e.dataTransfer.files).filter(file =>
        file.type === 'image/jpeg' || file.type === 'image/jpg'
    );
    if (files.length > 0) {
        handleFilesList(files);
    }
});

function handleFiles(e) {
    const files = Array.from(e.target.files);
    handleFilesList(files);
}

function handleFilesList(files) {
    selectedFiles = files;
    displayFileList();
    convertBtn.style.display = 'block';
    results.innerHTML = '';
}

function displayFileList() {
    imageList.innerHTML = '';
    selectedFiles.forEach((file, index) => {
        const fileItem = document.createElement('div');
        fileItem.className = 'file-item';

        const fileName = document.createElement('span');
        fileName.textContent = file.name;
        fileName.className = 'file-name';

        const fileSize = document.createElement('span');
        fileSize.textContent = formatFileSize(file.size);
        fileSize.className = 'file-size';

        const removeBtn = document.createElement('button');
        removeBtn.textContent = '×';
        removeBtn.className = 'remove-btn';
        removeBtn.onclick = () => removeFile(index);

        fileItem.appendChild(fileName);
        fileItem.appendChild(fileSize);
        fileItem.appendChild(removeBtn);
        imageList.appendChild(fileItem);
    });
}

function removeFile(index) {
    selectedFiles.splice(index, 1);
    if (selectedFiles.length === 0) {
        convertBtn.style.display = 'none';
        imageList.innerHTML = '';
    } else {
        displayFileList();
    }
}

function formatFileSize(bytes) {
    if (bytes < 1024) return bytes + ' B';
    else if (bytes < 1048576) return (bytes / 1024).toFixed(2) + ' KB';
    else return (bytes / 1048576).toFixed(2) + ' MB';
}

// Convert button click event
convertButton.addEventListener('click', convertImages);

async function convertImages() {
    if (selectedFiles.length === 0) return;

    convertButton.disabled = true;
    convertButton.textContent = 'Converting...';
    results.innerHTML = '';

    const quality = qualitySlider.value / 100;

    for (let i = 0; i < selectedFiles.length; i++) {
        const file = selectedFiles[i];
        try {
            const webpBlob = await convertToWebP(file, quality);
            displayResult(file, webpBlob);
        } catch (error) {
            displayError(file, error.message);
        }
    }

    convertButton.disabled = false;
    convertButton.textContent = 'Convert to WebP';
}

function convertToWebP(file, quality) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = (e) => {
            const img = new Image();

            img.onload = () => {
                const canvas = document.createElement('canvas');
                canvas.width = img.width;
                canvas.height = img.height;

                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0);

                canvas.toBlob((blob) => {
                    if (blob) {
                        resolve(blob);
                    } else {
                        reject(new Error('Conversion failed'));
                    }
                }, 'image/webp', quality);
            };

            img.onerror = () => {
                reject(new Error('Failed to load image'));
            };

            img.src = e.target.result;
        };

        reader.onerror = () => {
            reject(new Error('Failed to read file'));
        };

        reader.readAsDataURL(file);
    });
}

function displayResult(originalFile, webpBlob) {
    const resultItem = document.createElement('div');
    resultItem.className = 'result-item';

    const info = document.createElement('div');
    info.className = 'result-info';

    const originalName = originalFile.name.replace(/\.(jpg|jpeg)$/i, '');
    const webpName = originalName + '.webp';

    const nameEl = document.createElement('div');
    nameEl.className = 'result-name';
    nameEl.textContent = webpName;

    const sizeInfo = document.createElement('div');
    sizeInfo.className = 'size-info';
    const originalSize = originalFile.size;
    const webpSize = webpBlob.size;
    const savings = ((originalSize - webpSize) / originalSize * 100).toFixed(1);

    sizeInfo.innerHTML = `
        Original: ${formatFileSize(originalSize)} → WebP: ${formatFileSize(webpSize)}
        <span class="savings">(${savings}% smaller)</span>
    `;

    info.appendChild(nameEl);
    info.appendChild(sizeInfo);

    const downloadBtn = document.createElement('a');
    downloadBtn.className = 'download-btn';
    downloadBtn.textContent = 'Download';
    downloadBtn.href = URL.createObjectURL(webpBlob);
    downloadBtn.download = webpName;

    resultItem.appendChild(info);
    resultItem.appendChild(downloadBtn);
    results.appendChild(resultItem);
}

function displayError(file, errorMessage) {
    const errorItem = document.createElement('div');
    errorItem.className = 'result-item error';
    errorItem.textContent = `${file.name}: ${errorMessage}`;
    results.appendChild(errorItem);
}
