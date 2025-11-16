// シンプルなテストバージョン
module.exports = async (req, res) => {
  if (req.method === 'POST') {
    console.log('LINE Webhook received');
    res.status(200).json({ status: 'success', message: 'Received' });
  } else {
    res.status(405).end();
  }
};
