export const formatDate = (value: string | Date) => new Intl.DateTimeFormat('en-ZA').format(new Date(value))
