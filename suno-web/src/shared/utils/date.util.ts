/**
 * ISO To Local Desired String Convertion
 // #region ISO to Local (Custom)
 * @param isoString
 * @returns
 */
export const formatDate = (isoString: string): string => {
  const date = new Date(isoString);

  const months = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];

  const month = months[date.getMonth()];
  const day = date.getDate();
  const year = date.getFullYear();

  const hours = date.getHours();
  const minutes = date.getMinutes();
  const ampm = hours >= 12 ? 'PM' : 'AM';
  const formattedHours = hours % 12 || 12;
  const formattedMinutes = minutes < 10 ? `0${minutes}` : minutes;

  return `${month} ${day}, ${year} at ${formattedHours}:${formattedMinutes} ${ampm}`;
};
