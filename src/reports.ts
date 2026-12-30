import { Report } from './types';

const arxiv = (id: string) => `https://arxiv.org/abs/${id}`;

/**
 * Topic reports for the coursework, keyed by Coursework.id.
 * Every figure was checked against the cited source. None is a result of the coursework itself:
 * put those in `ownResults` on the coursework entry once they are available.
 */
export const REPORTS: Record<string, Report> = {
  bert: {
    summary:
      'BERT learns general English from unlabeled text, then adapts to a new task with a small amount of labeled data. For movie reviews, the choices that matter most are how long reviews are cut to fit, how high the learning rate is, and whether the model first reads more reviews without labels.',
    steps: ['Clean the text', 'Split into tokens', 'Shorten to 512', 'Fine-tune BERT', 'Test on unseen reviews'],
    sections: [
      {
        title: 'The task',
        text: 'The IMDB dataset holds 50,000 labeled reviews, split evenly into training and test sets with equal numbers of positive and negative examples. Only clear opinions are included: at least 7 out of 10 counts as positive, and at most 4 out of 10 as negative. Accuracy is therefore a fair measure, but it says nothing about lukewarm reviews.',
      },
      {
        title: 'How BERT solves it',
        text: 'The base model has 12 layers and 110 million parameters. It is pre-trained by hiding 15% of the tokens in a text and predicting them from the words on both sides, so it learns meaning from context. For classification, a single output layer is added on top and the whole network is trained a little further. The authors suggest 2 to 4 epochs with a learning rate between 2e-5 and 5e-5.',
      },
      {
        title: 'Long reviews',
        text: 'BERT reads at most 512 tokens, and many reviews are longer. Sun et al. compared three ways to shorten them. Keeping the first 128 and last 382 tokens gave 5.42% error, against 5.63% for the opening alone. This suggests that the end of a review carries useful signal, often the final verdict.',
      },
    ],
    table: {
      caption: 'Test error on IMDB for BERT base. Lower is better.',
      head: ['Approach', 'Error'],
      rows: [
        ['BERT as a fixed feature extractor', '6.79%'],
        ['Fine-tuned on labeled reviews', '5.40%'],
        ['Pre-trained further on reviews, then fine-tuned', '4.37%'],
      ],
      source: 'Sun et al., 2019',
    },
    watch: [
      'A learning rate that is too high erases what BERT already knows. Sun et al. needed a low rate, such as 2e-5, to avoid this.',
      'Classic cleaning steps such as removing stop words can hurt, because words like “not” change the meaning.',
      'Read the errors by hand. Sarcasm and mixed reviews are where a single accuracy figure hides the most.',
    ],
    refs: [
      { text: 'Devlin et al. BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding. 2018.', url: arxiv('1810.04805') },
      { text: 'Sun et al. How to Fine-Tune BERT for Text Classification? 2019.', url: arxiv('1905.05583') },
      { text: 'Maas et al. Large Movie Review Dataset. 2011.', url: 'https://ai.stanford.edu/~amaas/data/sentiment/' },
    ],
  },
  recommender: {
    summary:
      'A recommender fills in a table that is almost empty. Matrix factorization does it with short vectors for people and movies, and neural collaborative filtering replaces the simple match between them with a learned one. Later work shows that the simple version, tuned well, is still very hard to beat.',
    steps: ['Collect ratings', 'Learn taste vectors', 'Score unseen movies', 'Rank the best', 'Check on held-out choices'],
    sections: [
      {
        title: 'The task',
        text: 'Most people rate only a few movies. In the version of MovieLens used by He et al., 6,040 people and 3,706 movies share about one million ratings, which leaves 95.53% of the table empty. The goal is to predict which empty cells a person would enjoy.',
      },
      {
        title: 'Three ways to fill the table',
        text: 'Matrix factorization, the idea behind SVD recommenders, gives each person and each movie a short vector and multiplies the two to get a score. Neural collaborative filtering passes the vectors through a small network, so the match itself is learned. Content-based filtering compares descriptions such as genre and cast, so it can recommend a new movie that nobody has rated yet.',
      },
      {
        title: 'Is the neural version better?',
        text: 'The original paper reported clear gains. Rendle et al. repeated the comparison with a carefully tuned dot product and found that it outperformed the neural model in most settings; only the pre-trained version came close. The lesson is to tune the simple baseline as carefully as the new method.',
      },
    ],
    table: {
      caption: 'MovieLens 1M: how often the held-out movie appears in the top 10 (HR@10), and how high it ranks (NDCG@10). Higher is better.',
      head: ['Method', 'HR@10', 'NDCG@10'],
      rows: [
        ['Most popular movies', '0.4535', '0.2543'],
        ['Neural model (NeuMF)', '0.7093', '0.4349'],
        ['Tuned matrix factorization', '0.7294', '0.4523'],
      ],
      source: 'Rendle et al., 2020',
    },
    watch: [
      'Rating error and ranking quality are different goals. A model can predict stars well and still rank poorly.',
      'Split by time where possible, so the model never learns from ratings given after the ones it must predict.',
      'Always include the “most popular” list as a baseline. It is easy to build and stronger than it looks.',
    ],
    refs: [
      { text: 'He et al. Neural Collaborative Filtering. 2017.', url: arxiv('1708.05031') },
      { text: 'Rendle et al. Neural Collaborative Filtering vs. Matrix Factorization Revisited. 2020.', url: arxiv('2005.09683') },
    ],
  },
  yolo: {
    summary:
      'YOLO turns detection into a single prediction over the whole image, which makes it fast enough for video. With a custom dataset, the work shifts from the model to the data: enough examples, clean labels, and a model size that fits the hardware.',
    steps: ['Collect images', 'Label the boxes', 'Start from COCO weights', 'Train with augmentation', 'Check mAP and speed'],
    sections: [
      {
        title: 'The idea',
        text: 'Earlier detectors proposed regions first and then classified each one. YOLO looks at the image once and predicts boxes and classes together. The original model ran at 45 frames per second with 63.4 mAP on Pascal VOC 2007, and a smaller version reached 155 frames per second with 52.7 mAP.',
      },
      {
        title: 'Training on new objects',
        text: 'YOLOv5 comes with weights trained on COCO, so a new detector starts from features that already recognize edges, shapes and textures. Its guide recommends starting from these weights for small and medium datasets. Mosaic augmentation joins several training images into one, which shows the model objects at more scales and in more surroundings.',
      },
      {
        title: 'How much data is enough',
        text: 'The same guide recommends at least 1,500 images and 10,000 labeled objects per class. It also suggests up to 10% background images with nothing to detect, which reduces false alarms. A small custom dataset falls well short of that, so pre-trained weights and augmentation carry much of the load.',
      },
    ],
    table: {
      caption: 'YOLOv5 checkpoints on COCO at 640 pixels. A larger model is more accurate but heavier.',
      head: ['Model', 'mAP 50–95', 'Parameters', 'FLOPs'],
      rows: [
        ['YOLOv5n', '28.0', '1.9M', '4.5B'],
        ['YOLOv5s', '37.4', '7.2M', '16.5B'],
        ['YOLOv5m', '45.4', '21.2M', '49.0B'],
        ['YOLOv5l', '49.0', '46.5M', '109.1B'],
        ['YOLOv5x', '50.7', '86.7M', '205.7B'],
      ],
      source: 'Ultralytics YOLOv5 repository',
    },
    watch: [
      'Frames from the same video must stay in the same split. Otherwise the test set is almost a copy of the training set.',
      'mAP at 50% overlap is forgiving. Report the 50–95 average as well when box position matters.',
      'Look at results per class. A good average can hide one class the model rarely finds.',
    ],
    refs: [
      { text: 'Redmon et al. You Only Look Once: Unified, Real-Time Object Detection. 2015.', url: arxiv('1506.02640') },
      { text: 'Ultralytics. YOLOv5 repository and pre-trained checkpoints.', url: 'https://github.com/ultralytics/yolov5' },
      { text: 'Ultralytics. Tips for best training results.', url: 'https://docs.ultralytics.com/yolov5/tutorials/tips_for_best_training_results/' },
    ],
  },
  unet: {
    summary:
      'Segmentation labels every pixel, so the output has to be both correct and sharp at the border. U-Net gets this from its shape, and it can learn from very few images. In medical data the loss function matters just as much, because the region of interest is often tiny.',
    steps: ['Prepare image and mask', 'Augment both together', 'Compress for context', 'Restore for detail', 'Measure overlap'],
    sections: [
      {
        title: 'The architecture',
        text: 'U-Net has 23 convolutional layers in two halves. The first half shrinks the image to understand what is in it, and the second half enlarges it again to say where. Skip connections copy fine detail straight across from the first half to the second, which keeps the borders precise.',
      },
      {
        title: 'Learning from few images',
        text: 'Medical labels are slow and expensive because an expert has to draw them. The original network was trained on only 30 microscopy images for one benchmark. Elastic deformation made this possible: it bends image and mask together, which imitates how real tissue varies.',
      },
      {
        title: 'Choosing the loss',
        text: 'When a tumor fills a small part of the image, a model can score well per pixel by predicting “background” everywhere. Dice loss measures the overlap between prediction and truth, so an empty prediction scores badly. Focal loss takes another route and gives easy pixels less weight; its authors found a focusing value of 2 worked best for object detection.',
      },
    ],
    table: {
      caption: 'Overlap with the expert’s mask (IoU) in the ISBI cell tracking challenge 2015. Higher is better.',
      head: ['Dataset', 'U-Net', 'Second best'],
      rows: [
        ['PhC-U373', '92%', '83%'],
        ['DIC-HeLa', '77.5%', '46%'],
      ],
      source: 'Ronneberger et al., 2015',
    },
    watch: [
      'Split by patient. Slices from one patient look alike, and mixing them inflates the score.',
      'Report Dice or IoU. Pixel accuracy looks high even when the tumor is missed.',
      'Look at the worst cases as well as the average, since a missed small tumor matters most.',
    ],
    refs: [
      { text: 'Ronneberger et al. U-Net: Convolutional Networks for Biomedical Image Segmentation. 2015.', url: arxiv('1505.04597') },
      { text: 'Milletari et al. V-Net: Fully Convolutional Neural Networks for Volumetric Medical Image Segmentation. 2016.', url: arxiv('1606.04797') },
      { text: 'Lin et al. Focal Loss for Dense Object Detection. 2017.', url: arxiv('1708.02002') },
    ],
  },
  vit: {
    summary:
      'Convolutional networks are built on assumptions about images, while Vision Transformers learn most of that from data. On a small dataset such as CIFAR-100, the pre-training therefore decides the result more than the architecture does.',
    steps: ['Cut into patches', 'Turn patches into tokens', 'Attend across the image', 'Classify', 'Inspect attention'],
    sections: [
      {
        title: 'Two ways to see',
        text: 'A convolution looks at a small neighborhood and reuses the same filter everywhere, so locality is built in. A Vision Transformer cuts the image into patches, 16 × 16 pixels in the base design, and lets every patch attend to every other from the first layer. It can relate distant parts at once, but has to learn that neighboring patches belong together.',
      },
      {
        title: 'Why the data decides',
        text: 'Dosovitskiy et al. found that transformers trained on ImageNet alone fell a few points below ResNets of similar size, and moved ahead when pre-trained on 14 to 300 million images. DeiT later narrowed the gap through training strategy: with ImageNet as its only pre-training data, it still reached 90.8% on CIFAR-100.',
      },
      {
        title: 'The CIFAR-100 detail',
        text: 'CIFAR images are only 32 × 32 pixels, so 16 × 16 patches would leave four tokens to reason with. Images are usually enlarged to match a pre-trained model, or the patches are made smaller. This choice can change the result as much as the model, so both sides of a comparison need the same treatment.',
      },
    ],
    table: {
      caption: 'CIFAR-100 accuracy after pre-training on a larger dataset.',
      head: ['Model', 'Pre-trained on', 'Accuracy'],
      rows: [
        ['ViT-H/14', 'JFT-300M', '94.55%'],
        ['ViT-L/16', 'JFT-300M', '93.90%'],
        ['ResNet152x4 (BiT-L)', 'JFT-300M', '93.51%'],
        ['ViT-L/16', 'ImageNet-21k', '93.25%'],
        ['DeiT-B', 'ImageNet-1k', '90.8%'],
      ],
      source: 'Dosovitskiy et al., 2020 and Touvron et al., 2020',
    },
    watch: [
      'Compare models with the same pre-training, image size and training budget. Otherwise the test measures those instead.',
      'A single attention map can mislead. Attention rollout combines all layers and gives a fuller picture.',
      'Trained from scratch on 50,000 small images, a CNN is usually the safer choice.',
    ],
    refs: [
      { text: 'Dosovitskiy et al. An Image is Worth 16x16 Words: Transformers for Image Recognition at Scale. 2020.', url: arxiv('2010.11929') },
      { text: 'Touvron et al. Training data-efficient image transformers and distillation through attention. 2020.', url: arxiv('2012.12877') },
    ],
  },
  gan: {
    summary:
      'A GAN learns by competition, and that is also why it is hard to train: neither network has a fixed target. DCGAN and Progressive GAN each remove one source of instability, the first through architecture and the second through the order in which the model learns.',
    steps: ['Sample random noise', 'Generate an image', 'Judge real or fake', 'Update both networks', 'Inspect the samples'],
    sections: [
      {
        title: 'Why training is unstable',
        text: 'The generator tries to fool the discriminator, and the discriminator tries not to be fooled. Early in training the discriminator wins easily and the generator receives almost no signal. Goodfellow et al. suggested a changed objective for the generator that gives stronger gradients at that stage. A second problem is mode collapse, where the generator keeps producing a few images that work.',
      },
      {
        title: 'DCGAN: a stable recipe',
        text: 'DCGAN found convolutional designs that train reliably. It replaces pooling with strided convolutions, uses batch normalization, and removes fully connected hidden layers. The generator uses ReLU and the discriminator LeakyReLU. The authors also lowered the learning rate to 0.0002 and the momentum term to 0.5, because the usual 0.9 made training oscillate.',
      },
      {
        title: 'Progressive GAN: start small',
        text: 'Progressive GAN begins with 4 × 4 images and adds layers step by step until it reaches 1024 × 1024. The networks learn overall structure first and detail later. Most training happens at low resolution, so the authors reached comparable quality up to 2 to 6 times faster.',
      },
    ],
    table: {
      caption: 'What goes wrong, and what each model does about it.',
      head: ['Problem', 'Remedy', 'From'],
      rows: [
        ['Weak generator signal early on', 'Changed generator objective', 'Original GAN'],
        ['Training oscillates', 'Lower momentum and learning rate', 'DCGAN'],
        ['Large images are hard to learn', 'Grow resolution in steps', 'Progressive GAN'],
        ['Samples lack variety', 'Minibatch standard deviation', 'Progressive GAN'],
      ],
      source: 'Papers listed below',
    },
    watch: [
      'The loss does not show image quality. It can stay flat while the samples improve, or look fine while they collapse.',
      'Save samples from the same noise at every epoch. Collapse is easy to see that way.',
      'Check the nearest training images to make sure the model creates new ones and does not copy.',
    ],
    refs: [
      { text: 'Goodfellow et al. Generative Adversarial Networks. 2014.', url: arxiv('1406.2661') },
      { text: 'Radford et al. Unsupervised Representation Learning with Deep Convolutional Generative Adversarial Networks. 2015.', url: arxiv('1511.06434') },
      { text: 'Karras et al. Progressive Growing of GANs for Improved Quality, Stability, and Variation. 2017.', url: arxiv('1710.10196') },
    ],
  },
};
