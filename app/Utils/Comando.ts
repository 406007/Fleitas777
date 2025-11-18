@param {string} command - El texto ingresado por el usuario.
 * @returns {{ action: string, term: string }}
 */
export function processCommand(command) {
  const lowerCaseCommand = command.toLowerCase();
  
  if (lowerCaseCommand.startsWith('stock de') || lowerCaseCommand.startsWith('stock')) {
    // Expresión regular para extraer lo que viene después de 'stock de ' o 'stock '
    const term = lowerCaseCommand.replace(/stock\s+de\s*|stock\s*/, '').trim();
    return { action: 'stock_search', term: term };
  }
  
  if (lowerCaseCommand.startsWith('precio de') || lowerCaseCommand.startsWith('precio')) {
    // Expresión regular para extraer lo que viene después de 'precio de ' o 'precio '
    const term = lowerCaseCommand.replace(/precio\s+de\s*|precio\s*/, '').trim();
    return { action: 'price_search', term: term };
  }

  if (lowerCaseCommand.startsWith('buscar orden') || lowerCaseCommand.startsWith('orden')) {
    const term = lowerCaseCommand.replace(/buscar\s*orden\s*|orden\s*/, '').trim();
    return { action: 'order_search', term: term };
  }

  // Si no se reconoce un comando específico, lo tratamos como búsqueda general de producto
  return { action: 'general_search', term: lowerCaseCommand };
}