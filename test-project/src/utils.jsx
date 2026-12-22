export function GetImageUrl(person, size = 's'){
    return(
        'https://react.dev/images/docs/scientists/' +
    person.imageId +
    size +
    '.jpg'
    );
}