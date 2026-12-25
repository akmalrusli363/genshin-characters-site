export const checkForAvailableLink = (url: string): Promise<boolean> => {
  return new Promise((resolve) => {
    fetch(url, { method: 'HEAD' })
      .then((response) => {
        resolve(response.ok);
      })
      .catch(() => {
        resolve(false);
      });
  });
}

export const checkForAvailableLinkSync = (url: string): boolean => {
  try {
    const xhr = new XMLHttpRequest();
    xhr.open('HEAD', url, false);
    xhr.send();
    return xhr.status === 200;
  } catch {
    return false;
  }
}

export const checkForAvailableLinkAsync = async (url: string): Promise<boolean> => {
  try {
    const response = await fetch(url, { method: 'HEAD' });
    return response.ok || response.redirected;
  } catch {
    return false;
  }
}

// get url as is if response is ok, else if redirected, get redirected url, else return undefined
export const getAvailableLinkAsync = async (url: string): Promise<string | undefined> => {
  try {
    const response = await fetch(url, { redirect: 'follow', method: 'GET' });
    console.log("response data:", response);
    if (response.ok) {
      return url;
    } else if (response.redirected || (response.status >= 300 && response.status < 400)) {
      return response.url;
    }
    return undefined;
  } catch {
    return undefined;
  }
}
