/**
 * Our Master: where the reader is in each flowing text. The sections write it from their
 * [data-beat] blocks (block index + how far it has been read, over the number of blocks),
 * so the scene always matches the words on screen whatever the screen size.
 */
export const storyProgress = { value: 0 };
export const forestProgress = { value: 0 };
