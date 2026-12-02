
import Swal from 'sweetalert2';

const theme = {
    background: '#252525',
    color: '#e8d9c0',
    confirmButtonColor: '#ad8950',
    cancelButtonColor: '#e8d9c0',
};

export const notify = (title, text, icon = 'success', buttonText = 'Continue') => {
    return Swal.fire({
        ...theme,
        title,
        text,
        icon,
        confirmButtonText: buttonText,
        buttonsStyling: true,
    });
};

export const confirmAction = async (
    title,
    text,
    confirmText = 'Yes, continue'
) => {
    const result = await Swal.fire({
        ...theme,
        title,
        text,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: confirmText,
        cancelButtonText: 'Cancel',
        reverseButtons: true,
    });

    return result.isConfirmed;
};

export const toast = (title, icon = 'success') => {
    return Swal.fire({
        ...theme,
        toast: true,
        position: 'top-end',
        icon,
        title,
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true,
    });
};
