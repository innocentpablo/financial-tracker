export const getAll = (Model) => async (req, res) => {
  const items = await Model.find({ userId: req.user.id }).sort({ createdAt: -1 });
  res.json(items);
};
export const createOne = (Model) => async (req, res) => {
  const item = await Model.create({ ...req.body, userId: req.user.id });
  res.status(201).json(item);
};
export const updateOne = (Model) => async (req, res) => {
  const item = await Model.findOneAndUpdate(
    { _id: req.params.id, userId: req.user.id },
    req.body,
    { new: true }
  );
  if (!item) return res.status(404).json({ message: 'Not found' });
  res.json(item);
};
export const deleteOne = (Model) => async (req, res) => {
  const item = await Model.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
  if (!item) return res.status(404).json({ message: 'Not found' });
  res.json({ message: 'Deleted' });
};